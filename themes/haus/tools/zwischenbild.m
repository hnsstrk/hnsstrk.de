// Zwischenbilder über VideoToolbox (Apple Silicon). zwischenbild <Breite> <Höhe> <film.nv12> <aus.nv12> a:b:phase …
#import <Foundation/Foundation.h>
#import <VideoToolbox/VideoToolbox.h>
#import <CoreVideo/CoreVideo.h>
static int W,H;
static CVPixelBufferRef neu(NSDictionary*a){CVPixelBufferRef p=NULL;NSMutableDictionary*d=[a mutableCopy];d[(id)kCVPixelBufferIOSurfacePropertiesKey]=@{};OSType f=kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange;d[(id)kCVPixelBufferPixelFormatTypeKey]=@(f);
 CVReturn r=CVPixelBufferCreate(NULL,W,H,f,(__bridge CFDictionaryRef)d,&p);if(r){fprintf(stderr,"Puffer %d\n",r);exit(2);}
 CVBufferSetAttachment(p,kCVImageBufferYCbCrMatrixKey,kCVImageBufferYCbCrMatrix_ITU_R_709_2,kCVAttachmentMode_ShouldPropagate);CVBufferSetAttachment(p,kCVImageBufferColorPrimariesKey,kCVImageBufferColorPrimaries_ITU_R_709_2,kCVAttachmentMode_ShouldPropagate);CVBufferSetAttachment(p,kCVImageBufferTransferFunctionKey,kCVImageBufferTransferFunction_ITU_R_709_2,kCVAttachmentMode_ShouldPropagate);return p;}
static void kopie(CVPixelBufferRef p,uint8_t*b,BOOL rein){CVPixelBufferLockBaseAddress(p,0);for(int e=0;e<2;e++){uint8_t*z=CVPixelBufferGetBaseAddressOfPlane(p,e);size_t s=CVPixelBufferGetBytesPerRowOfPlane(p,e);int h=e?H/2:H;for(int y=0;y<h;y++){if(rein)memcpy(z+y*s,b,W);else memcpy(b,z+y*s,W);b+=W;}}CVPixelBufferUnlockBaseAddress(p,0);}
int main(int c,char**v){@autoreleasepool{W=atoi(v[1]);H=atoi(v[2]);size_t G=(size_t)W*H*3/2;NSData*d=[NSData dataWithContentsOfFile:@(v[3]) options:NSDataReadingMappedIfSafe error:nil];
 if(!VTFrameRateConversionConfiguration.supported){fprintf(stderr,"nicht unterstützt\n");return 3;}
 VTFrameRateConversionConfiguration*k=[[VTFrameRateConversionConfiguration alloc]initWithFrameWidth:W frameHeight:H usePrecomputedFlow:NO qualityPrioritization:VTFrameRateConversionConfigurationQualityPrioritizationQuality revision:VTFrameRateConversionConfiguration.defaultRevision];
 if(getenv("INFO"))for(NSNumber*n in k.frameSupportedPixelFormats){uint32_t f=CFSwapInt32HostToBig(n.unsignedIntValue);fprintf(stderr,"%.4s ",(char*)&f);}
 NSError*e=nil;VTFrameProcessor*p=[VTFrameProcessor new];if(![p startSessionWithConfiguration:k error:&e]){fprintf(stderr,"%s\n",e.description.UTF8String);return 4;}
 FILE*o=fopen(v[4],"wb");uint8_t*b=malloc(G);
 for(int i=5;i<c;i++){@autoreleasepool{int a,z;float q;if(sscanf(v[i],"%d:%d:%f",&a,&z,&q)!=3)return 5;CVPixelBufferRef A=neu(k.sourcePixelBufferAttributes),Z=neu(k.sourcePixelBufferAttributes),M=neu(k.destinationPixelBufferAttributes);
  kopie(A,(uint8_t*)d.bytes+a*G,YES);kopie(Z,(uint8_t*)d.bytes+z*G,YES);
  VTFrameProcessorFrame*fa=[[VTFrameProcessorFrame alloc]initWithBuffer:A presentationTimeStamp:CMTimeMake(0,24)],*fz=[[VTFrameProcessorFrame alloc]initWithBuffer:Z presentationTimeStamp:CMTimeMake(24,24)],*fm=[[VTFrameProcessorFrame alloc]initWithBuffer:M presentationTimeStamp:CMTimeMake((int)(24*q),24)];
  VTFrameRateConversionParameters*r=[[VTFrameRateConversionParameters alloc]initWithSourceFrame:fa nextFrame:fz opticalFlow:nil interpolationPhase:@[@(q)] submissionMode:VTFrameRateConversionParametersSubmissionModeRandom destinationFrames:@[fm]];
  if(![p processWithParameters:r error:&e]){fprintf(stderr,"%s\n",e.description.UTF8String);return 6;}
  kopie(M,b,NO);fwrite(b,1,G,o);CVPixelBufferRelease(A);CVPixelBufferRelease(Z);CVPixelBufferRelease(M);}}
 fclose(o);[p endSession];}return 0;}
