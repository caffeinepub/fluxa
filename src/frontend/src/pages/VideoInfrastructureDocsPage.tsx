import { useEffect } from 'react';
import AppShell from '../components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Upload, Cog, Globe, Layers, Info } from 'lucide-react';

export default function VideoInfrastructureDocsPage() {
  useEffect(() => {
    document.title = 'Video Infrastructure - Fluxa';
  }, []);

  return (
    <AppShell maxWidth="xl">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Video Infrastructure Documentation</h1>
          <p className="text-lg text-muted-foreground">
            Understanding Fluxa's pro-level media pipeline for high-quality animation streaming
          </p>
        </div>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Important:</strong> The video processing pipeline described below requires external infrastructure.
            Fluxa stores video metadata and playback URLs on-chain, but transcoding, storage, and CDN delivery
            must be handled by external services (AWS, GCP, or specialized video platforms).
          </AlertDescription>
        </Alert>

        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Browser Compatibility:</strong> Fluxa's video player currently supports native HLS playback (Safari, iOS).
            For broader browser support (Chrome, Firefox, Edge), use a video platform that provides automatic format conversion
            or serves both HLS and MP4 formats (e.g., Cloudflare Stream, Mux, or AWS MediaConvert with CloudFront).
          </AlertDescription>
        </Alert>

        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Upload Video Option:</strong> Admins can access the Upload Video feature from Admin → Videos → Upload Video.
            This feature supports files up to 10GB and requires external infrastructure with direct-to-storage, chunked uploads.
          </AlertDescription>
        </Alert>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                1. Large File Upload (Up to 10GB)
              </CardTitle>
              <CardDescription>Handling massive animation source files</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                High-quality animation files can reach 10GB or more. Standard HTTP uploads fail at this scale.
                The Upload Video feature in the admin panel provides a UI for large file uploads, but requires
                external infrastructure to be configured.
              </p>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Recommended Approach:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>Multipart Upload:</strong> Break files into chunks (5-100MB each)</li>
                  <li><strong>Resumability:</strong> Track uploaded chunks to resume after interruptions</li>
                  <li><strong>Storage:</strong> AWS S3, Google Cloud Storage, or Azure Blob Storage</li>
                  <li><strong>Direct Upload:</strong> Generate presigned URLs for client-side uploads</li>
                  <li><strong>Progress Tracking:</strong> Monitor upload progress with real-time feedback</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                ⚠️ Not implemented in canister: File uploads must go directly to cloud storage providers.
                The canister only stores metadata and playback URLs after upload completes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cog className="h-5 w-5 text-primary" />
                2. Transcoding & Adaptive Bitrate Packaging
              </CardTitle>
              <CardDescription>Converting source files to streamable formats</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                Animation requires special encoding settings to preserve sharp lines and vibrant colors without bloat.
              </p>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Animation-Optimized Bitrate Ladder:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>4K (2160p):</strong> 15-25 Mbps (H.265/HEVC preferred)</li>
                  <li><strong>1080p:</strong> 6-10 Mbps</li>
                  <li><strong>720p:</strong> 3-5 Mbps</li>
                  <li><strong>480p:</strong> 1.5-2.5 Mbps</li>
                  <li><strong>360p:</strong> 0.7-1.2 Mbps (mobile fallback)</li>
                </ul>
              </div>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Encoding Tools:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>FFmpeg:</strong> Open-source, full control over encoding parameters</li>
                  <li><strong>AWS Elemental MediaConvert:</strong> Managed service with animation presets</li>
                  <li><strong>Google Transcoder API:</strong> Scalable cloud transcoding</li>
                  <li><strong>Mux:</strong> Developer-friendly video platform with built-in optimization</li>
                  <li><strong>Cloudflare Stream:</strong> Automatic format conversion for all browsers</li>
                </ul>
              </div>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Output Formats:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>HLS (.m3u8):</strong> Apple standard, natively supported in Safari/iOS</li>
                  <li><strong>DASH (.mpd):</strong> Industry standard, requires JavaScript player</li>
                  <li><strong>MP4:</strong> Universal fallback for maximum browser compatibility</li>
                  <li>Adaptive formats enable automatic quality switching based on network conditions</li>
                </ul>
              </div>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Browser Compatibility Strategy:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>Safari/iOS:</strong> Native HLS support (no additional player needed)</li>
                  <li><strong>Chrome/Firefox/Edge:</strong> Use video platforms with automatic format conversion (Cloudflare Stream, Mux) or serve MP4 fallback</li>
                  <li><strong>Recommended:</strong> Use a video platform that handles format conversion automatically</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                ⚠️ Not implemented in canister: Transcoding must be handled by external services.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                3. Content Delivery Network (CDN)
              </CardTitle>
              <CardDescription>Global distribution for low-latency streaming</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                Anime fans are worldwide. A CDN ensures smooth playback regardless of viewer location.
              </p>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">CDN Requirements:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>Edge Caching:</strong> Store video segments close to viewers</li>
                  <li><strong>Byte-Range Requests:</strong> Support seeking without downloading entire file</li>
                  <li><strong>CORS Headers:</strong> Enable cross-origin playback</li>
                  <li><strong>SSL/TLS:</strong> Required for modern browsers</li>
                </ul>
              </div>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Recommended CDN Providers:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li><strong>Cloudflare:</strong> Free tier available, excellent for video</li>
                  <li><strong>AWS CloudFront:</strong> Integrates with S3 and MediaConvert</li>
                  <li><strong>Fastly:</strong> Real-time purging and analytics</li>
                  <li><strong>Bunny CDN:</strong> Cost-effective with video optimization</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                ⚠️ Not implemented in canister: CDN configuration is external.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                4. Complete Workflow
              </CardTitle>
              <CardDescription>Putting it all together</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Step-by-Step Process:</h4>
                <ol className="text-sm space-y-2 list-decimal list-inside text-muted-foreground">
                  <li>
                    <strong>Upload:</strong> Admin uses Upload Video feature to upload large file (up to 10GB) 
                    directly to external storage via multipart upload
                  </li>
                  <li>
                    <strong>Transcode:</strong> External service converts source to HLS/DASH with multiple bitrates
                  </li>
                  <li>
                    <strong>Store:</strong> Transcoded files saved to cloud storage (S3, GCS, etc.)
                  </li>
                  <li>
                    <strong>Distribute:</strong> CDN caches video segments globally
                  </li>
                  <li>
                    <strong>Metadata:</strong> Admin continues to metadata form, pastes playback URL, and saves to canister
                  </li>
                  <li>
                    <strong>Playback:</strong> Users stream from CDN URLs stored in canister metadata
                  </li>
                </ol>
              </div>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">What Fluxa Stores On-Chain:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li>Video metadata (title, description, duration, tags, categories)</li>
                  <li>Playback URL (HLS .m3u8 endpoint)</li>
                  <li>Poster image URL</li>
                  <li>User playback progress</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                ✅ This architecture keeps the canister lightweight while supporting enterprise-grade video delivery.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="border-t pt-6">
          <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              To enable the Upload Video feature with 10GB support, you'll need to:
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>Set up an external storage service (AWS S3, Google Cloud Storage, etc.)</li>
              <li>Configure multipart upload with presigned URLs or upload tokens</li>
              <li>Implement or use a transcoding service for HLS/DASH conversion</li>
              <li>Set up a CDN for global content delivery</li>
              <li>Configure the upload endpoint in your application environment</li>
            </ol>
            <p className="mt-4">
              For development and testing, you can skip the upload step and directly paste playback URLs 
              from existing video hosting services using the "Add Video" button.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
