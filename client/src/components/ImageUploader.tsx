import { useState } from "react";
import Uppy from "@uppy/core";
import { DashboardModal } from "@uppy/react";
import AwsS3 from "@uppy/aws-s3";
import type { UploadResult } from "@uppy/core";
import { Button } from "@/components/ui/button";
import { ImagePlus } from "lucide-react";

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void;
  buttonText?: string;
  buttonVariant?: "default" | "outline" | "ghost";
  className?: string;
}

export function ImageUploader({
  onUploadComplete,
  buttonText = "Загрузить изображение",
  buttonVariant = "outline",
  className,
}: ImageUploaderProps) {
  const [showModal, setShowModal] = useState(false);
  const [uppy] = useState(() =>
    new Uppy({
      restrictions: {
        maxNumberOfFiles: 1,
        maxFileSize: 10485760, // 10MB
        allowedFileTypes: ['image/*'],
      },
      autoProceed: false,
    })
      .use(AwsS3, {
        shouldUseMultipart: false,
        getUploadParameters: async (file) => {
          const response = await fetch('/api/admin/upload-url', {
            method: 'POST',
            credentials: 'include',
          });
          const data = await response.json();
          
          // Store publicPath in file meta for later retrieval
          file.meta.publicPath = data.publicPath;
          
          return {
            method: 'PUT' as const,
            url: data.uploadURL,
          };
        },
      })
      .on("complete", (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
        if (result.successful && result.successful[0]) {
          // Retrieve publicPath from file meta
          const publicPath = result.successful[0].meta?.publicPath as string;
          
          if (publicPath) {
            onUploadComplete(publicPath);
          } else {
            console.error('No public path found in upload result');
          }
          
          setShowModal(false);
          uppy.cancelAll();
        }
      })
  );

  return (
    <>
      <Button
        type="button"
        variant={buttonVariant}
        onClick={() => setShowModal(true)}
        className={className}
      >
        <ImagePlus className="mr-2 h-5 w-5" />
        {buttonText}
      </Button>

      <DashboardModal
        uppy={uppy}
        open={showModal}
        onRequestClose={() => setShowModal(false)}
        proudlyDisplayPoweredByUppy={false}
      />
    </>
  );
}
