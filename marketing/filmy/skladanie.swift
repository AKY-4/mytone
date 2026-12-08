// Składa film MP4 z klatek PNG i ścieżki WAV (H.264 + AAC, równe 30 klatek na sekundę).
// Użycie: swift skladanie.swift <folder z klatkami> <dzwiek.wav> <wyjscie.mp4> <fps>
import AVFoundation
import CoreGraphics
import Foundation
import ImageIO

let args = CommandLine.arguments
let folder = args[1], dzwiek = args[2], wyjscie = args[3]
let fps = Int32(args[4]) ?? 30
let W = 1080, H = 1920

let pliki = try FileManager.default.contentsOfDirectory(atPath: folder).filter { $0.hasSuffix(".png") }.sorted()
try? FileManager.default.removeItem(atPath: wyjscie)
let writer = try AVAssetWriter(outputURL: URL(fileURLWithPath: wyjscie), fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true

let obraz = AVAssetWriterInput(mediaType: .video, outputSettings: [
  AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: W, AVVideoHeightKey: H,
  AVVideoCompressionPropertiesKey: [
    AVVideoAverageBitRateKey: 8_000_000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
    AVVideoExpectedSourceFrameRateKey: fps, AVVideoMaxKeyFrameIntervalKey: fps * 2,
  ],
  AVVideoColorPropertiesKey: [
    AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
    AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
    AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2,
  ],
])
obraz.expectsMediaDataInRealTime = false
let adapter = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: obraz, sourcePixelBufferAttributes: [
  kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
  kCVPixelBufferWidthKey as String: W, kCVPixelBufferHeightKey as String: H,
])
writer.add(obraz)

let zrodlo = AVURLAsset(url: URL(fileURLWithPath: dzwiek))
let reader = try AVAssetReader(asset: zrodlo)
let odczyt = AVAssetReaderTrackOutput(track: zrodlo.tracks(withMediaType: .audio)[0], outputSettings: [
  AVFormatIDKey: kAudioFormatLinearPCM, AVLinearPCMBitDepthKey: 16, AVLinearPCMIsFloatKey: false,
  AVLinearPCMIsBigEndianKey: false, AVLinearPCMIsNonInterleaved: false,
])
reader.add(odczyt)
let audio = AVAssetWriterInput(mediaType: .audio, outputSettings: [
  AVFormatIDKey: kAudioFormatMPEG4AAC, AVSampleRateKey: 44100, AVNumberOfChannelsKey: 2, AVEncoderBitRateKey: 192_000,
])
audio.expectsMediaDataInRealTime = false
writer.add(audio)

guard writer.startWriting(), reader.startReading() else { fatalError("Nie udało się rozpocząć zapisu: \(String(describing: writer.error))") }
writer.startSession(atSourceTime: .zero)

let sRGB = CGColorSpace(name: CGColorSpace.sRGB)!
func bufor(_ sciezka: String) -> CVPixelBuffer? {
  guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: sciezka) as CFURL, nil),
        let img = CGImageSourceCreateImageAtIndex(src, 0, nil), let pula = adapter.pixelBufferPool else { return nil }
  var wynik: CVPixelBuffer?
  CVPixelBufferPoolCreatePixelBuffer(nil, pula, &wynik)
  guard let pb = wynik else { return nil }
  CVPixelBufferLockBaseAddress(pb, [])
  let ctx = CGContext(data: CVPixelBufferGetBaseAddress(pb), width: W, height: H, bitsPerComponent: 8,
                      bytesPerRow: CVPixelBufferGetBytesPerRow(pb), space: sRGB,
                      bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)
  ctx?.draw(img, in: CGRect(x: 0, y: 0, width: W, height: H))
  CVPixelBufferUnlockBaseAddress(pb, [])
  return pb
}

let grupa = DispatchGroup()
var numer = 0
grupa.enter()
obraz.requestMediaDataWhenReady(on: DispatchQueue(label: "obraz")) {
  while obraz.isReadyForMoreMediaData {
    if numer >= pliki.count { obraz.markAsFinished(); grupa.leave(); return }
    guard let pb = bufor(folder + "/" + pliki[numer]) else { fatalError("Zła klatka \(pliki[numer])") }
    adapter.append(pb, withPresentationTime: CMTime(value: CMTimeValue(numer), timescale: fps))
    numer += 1
  }
}
grupa.enter()
audio.requestMediaDataWhenReady(on: DispatchQueue(label: "dzwiek")) {
  while audio.isReadyForMoreMediaData {
    guard let probka = odczyt.copyNextSampleBuffer() else { audio.markAsFinished(); grupa.leave(); return }
    audio.append(probka)
  }
}
grupa.wait()
writer.endSession(atSourceTime: CMTime(value: CMTimeValue(pliki.count), timescale: fps))
let koniec = DispatchSemaphore(value: 0)
writer.finishWriting { koniec.signal() }
koniec.wait()
if writer.status != .completed { fatalError("Zapis nieudany: \(String(describing: writer.error))") }
print("klatki: \(pliki.count), czas: \(Double(pliki.count) / Double(fps)) s")
