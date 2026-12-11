import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const workDir = path.resolve('tmp-ux-video');
fs.mkdirSync(workDir, { recursive: true });

const molarImg = 'src/assets/images/klykium_tooth_molar_1796847074490.jpg';
const teethRowImg = 'src/assets/images/klykium_teeth_row_1796847076616.jpg';
const smileImg = 'src/assets/images/klykium_smile_macro_1796847076781.jpg';
const dentistImg = 'src/assets/images/klykium_dentist_video_1796847076066.jpg';
const outVideo = 'public/klykium-ux-demo-video.mp4';

function run(cmd) {
  execSync(cmd, { stdio: 'inherit' });
}

const ltr = (s) => `\u202A${s}\u202C`;
const rtl = (s) => `\u202B${s}\u202C`;

// 1. Create crisp macOS-style pointer cursor PNG (32x38) with white outline & drop shadow
run(
  `convert -size 36x42 xc:none -fill "rgba(0,0,0,0.35)" -draw "polygon 6,4 6,34 14,27 19,38 23,36 18,25 28,25" -blur 0x1.5 -fill "#111214" -stroke "#FFFFFF" -strokewidth 2 -draw "polygon 4,2 4,32 12,25 17,36 21,34 16,23 26,23" "${workDir}/cursor.png"`
);

// 2. Create crisp white circular drag handle PNG (36x36) for the Before/After slider
run(
  `convert -size 40x40 xc:none -fill "rgba(0,0,0,0.22)" -draw "circle 20,21 20,38" -blur 0x1.5 -fill "#FFFFFF" -draw "circle 20,20 20,37" -stroke "#1A1A1D" -strokewidth 2 -fill none -draw "polyline 17,15 13,20 17,25" -draw "polyline 23,15 27,20 23,25" "${workDir}/handle.png"`
);

// 2b. Create crisp Play button PNG (42x42) for clinic video preview card
run(
  `convert -size 42x42 xc:none -fill "rgba(17,18,20,0.68)" -stroke "rgba(255,255,255,0.45)" -strokewidth 1.5 -draw "circle 21,21 21,40" -fill "#FFFFFF" -stroke none -draw "polygon 17,13 17,29 29,21" "${workDir}/play_btn.png"`
);

// 3. Prepare Scene 1 & 2 base canvas (Browser mockup frame 1280x720 for Brand Story)
run(
  `ffmpeg -y -f lavfi -i color=c=#F1F2F4:s=1280x720:d=1 -i "${molarImg}" -i "${dentistImg}" -i "${workDir}/play_btn.png" -filter_complex "\
[1:v]scale=480:360,crop=480:210:0:40,eq=brightness=0.06:contrast=1.02[molar];\
[2:v]scale=264:198,crop=264:162:0:18,eq=saturation=0.72:brightness=-0.04[doc];\
[0:v]drawbox=x=0:y=0:w=1280:h=36:color=#E4E5E8@1.0:t=fill,\
drawbox=x=0:y=35:w=1280:h=1:color=#D4D5DA@1.0:t=fill,\
drawbox=x=460:y=7:w=360:h=22:color=#FFFFFF@0.9:t=fill,\
drawbox=x=415:y=46:w=450:h=36:color=#E6E7EA@1.0:t=fill,\
drawbox=x=420:y=50:w=74:h=28:color=#1A1A1D@1.0:t=fill,\
drawbox=x=925:y=48:w=32:h=32:color=#E6E7EA@1.0:t=fill,\
drawbox=x=964:y=48:w=48:h=32:color=#E6E7EA@1.0:t=fill,\
drawbox=x=1020:y=48:w=224:h=32:color=#1A1A1D@1.0:t=fill,\
drawbox=x=36:y=102:w=596:h=516:color=#EBEDF0@1.0:t=fill,\
drawbox=x=648:y=102:w=596:h=516:color=#111214@1.0:t=fill[base];\
[base][molar]overlay=x=94:y=408[b1];\
[b1][doc]overlay=x=948:y=322[b2];\
[b2][3:v]overlay=x=1059:y=382,\
drawbox=x=948:y=322:w=264:h=162:color=#FFFFFF@0.28:t=2,\
drawbox=x=0:y=632:w=1280:h=88:color=#111214@0.94:t=fill,\
drawbox=x=0:y=630:w=1280:h=2:color=#FFFFFF@0.22:t=fill" -frames:v 1 "${workDir}/frame_brand_en.png"`
);

// Scene 1 (7.5s): Animate cursor gliding from Nav -> Clinic Video preview -> Language Switcher
run(
  `ffmpeg -y -loop 1 -i "${workDir}/frame_brand_en.png" -i "${workDir}/cursor.png" -t 7.5 -filter_complex "\
[0:v][1:v]overlay=x='if(lt(t,2.2), 455+t*140, if(lt(t,4.8), 763+(t-2.2)*122, 1080-(t-4.8)*42))':y='if(lt(t,2.2), 62, if(lt(t,4.8), 62+(t-2.2)*132, 405-(t-4.8)*128))'[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s1_ux.mp4"`
);

// Scene 2 (6.5s): Arabic RTL Brand Story View (same clean architectural split, RTL active state)
run(
  `ffmpeg -y -f lavfi -i color=c=#F1F2F4:s=1280x720:d=1 -i "${molarImg}" -i "${dentistImg}" -i "${workDir}/play_btn.png" -filter_complex "\
[1:v]scale=480:360,crop=480:210:0:40,eq=brightness=0.06:contrast=1.02[molar];\
[2:v]scale=264:198,crop=264:162:0:18,eq=saturation=0.72:brightness=-0.04[doc];\
[0:v]drawbox=x=0:y=0:w=1280:h=36:color=#E4E5E8@1.0:t=fill,\
drawbox=x=0:y=35:w=1280:h=1:color=#D4D5DA@1.0:t=fill,\
drawbox=x=460:y=7:w=360:h=22:color=#FFFFFF@0.9:t=fill,\
drawbox=x=415:y=46:w=450:h=36:color=#E6E7EA@1.0:t=fill,\
drawbox=x=786:y=50:w=74:h=28:color=#1A1A1D@1.0:t=fill,\
drawbox=x=36:y=48:w=185:h=32:color=#1A1A1D@1.0:t=fill,\
drawbox=x=229:y=48:w=48:h=32:color=#FFFFFF@1.0:t=fill,\
drawbox=x=285:y=48:w=32:h=32:color=#E6E7EA@1.0:t=fill,\
drawbox=x=36:y=102:w=596:h=516:color=#EBEDF0@1.0:t=fill,\
drawbox=x=648:y=102:w=596:h=516:color=#111214@1.0:t=fill[base];\
[base][molar]overlay=x=94:y=408[b1];\
[b1][doc]overlay=x=948:y=322[b2];\
[b2][3:v]overlay=x=1059:y=382,\
drawbox=x=948:y=322:w=264:h=162:color=#FFFFFF@0.28:t=2,\
drawbox=x=0:y=632:w=1280:h=88:color=#111214@0.94:t=fill,\
drawbox=x=0:y=630:w=1280:h=2:color=#FFFFFF@0.22:t=fill" -frames:v 1 "${workDir}/frame_brand_ar.png"`
);

run(
  `ffmpeg -y -loop 1 -i "${workDir}/frame_brand_ar.png" -i "${workDir}/cursor.png" -t 6.5 -filter_complex "\
[0:v][1:v]overlay=x='252+t*80':y='64+t*36'[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s2_ux.mp4"`
);

// 4. Scene 3 (10.5s): 04 | BEFORE/AFTER Live Slider Drag UX!
run(
  `ffmpeg -y -f lavfi -i color=c=#F1F2F4:s=1280x720:d=1 -i "${teethRowImg}" -filter_complex "\
[1:v]scale=560:315,crop=560:175:0:120,eq=brightness=0.05:contrast=1.02[teeth];\
[0:v]drawbox=x=0:y=0:w=1280:h=36:color=#E4E5E8@1.0:t=fill,\
drawbox=x=0:y=35:w=1280:h=1:color=#D4D5DA@1.0:t=fill,\
drawbox=x=460:y=7:w=360:h=22:color=#FFFFFF@0.9:t=fill,\
drawbox=x=415:y=46:w=450:h=36:color=#E6E7EA@1.0:t=fill,\
drawbox=x=420:y=50:w=74:h=28:color=#1A1A1D@1.0:t=fill,\
drawbox=x=36:y=48:w=185:h=32:color=#1A1A1D@1.0:t=fill,\
drawbox=x=36:y=102:w=596:h=516:color=#EAECF0@1.0:t=fill[base];\
[base][teeth]overlay=x=54:y=440,\
drawbox=x=0:y=632:w=1280:h=88:color=#111214@0.94:t=fill,\
drawbox=x=0:y=630:w=1280:h=2:color=#FFFFFF@0.22:t=fill" -frames:v 1 "${workDir}/frame_ba_left.png"`
);

run(
  `ffmpeg -y -i "${smileImg}" -vf "scale=688:516,crop=596:516:46:0,colorbalance=rs=0.04:gs=0.01:bs=-0.16,eq=brightness=-0.03:contrast=0.98" -frames:v 1 "${workDir}/ba_before.png"`
);
run(
  `ffmpeg -y -i "${smileImg}" -vf "scale=688:516,crop=596:516:46:0,eq=brightness=0.05:contrast=1.06:saturation=0.86" -frames:v 1 "${workDir}/ba_after.png"`
);

// Generate animated Before/After comparison frames with moving divider, handle, and cursor!
// x_split moves smoothly: 0..2s at 316px (53%), 2..5s drags left to 120px, 5..8.5s drags right to 480px, 8.5..10.5s settles back to 316px
run(
  `ffmpeg -y -loop 1 -i "${workDir}/frame_ba_left.png" -loop 1 -i "${workDir}/ba_after.png" -loop 1 -i "${workDir}/ba_before.png" -loop 1 -i "${workDir}/handle.png" -loop 1 -i "${workDir}/cursor.png" -t 10.5 -filter_complex "\
[0:v][1:v]overlay=x=648:y=102[with_after];\
[2:v]format=rgba[bef_rgba];\
[bef_rgba]geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(X, if(lt(T,1.8), 316, if(lt(T,4.6), 316 - (T-1.8)/2.8*196, if(lt(T,8.0), 120 + (T-4.6)/3.4*360, 480 - (T-8.0)/2.5*164)))), 255, 0)'[bef_clip];\
[with_after][bef_clip]overlay=x=648:y=102[comp];\
[comp]drawbox=x='648+if(lt(t,1.8), 316, if(lt(t,4.6), 316 - (t-1.8)/2.8*196, if(lt(t,8.0), 120 + (t-4.6)/3.4*360, 480 - (t-8.0)/2.5*164)))':y=102:w=2:h=516:color=#FFFFFF@1.0:t=fill[with_line];\
[with_line][3:v]overlay=x='629+if(lt(t,1.8), 316, if(lt(t,4.6), 316 - (t-1.8)/2.8*196, if(lt(t,8.0), 120 + (t-4.6)/3.4*360, 480 - (t-8.0)/2.5*164)))':y=340[with_handle];\
[with_handle]drawbox=x=664:y=574:w=62:h=26:color=#FFFFFF@0.95:t=fill,drawbox=x=1168:y=574:w=58:h=26:color=#1A1A1D@0.92:t=fill[with_badges];\
[with_badges][4:v]overlay=x='648+if(lt(t,1.8), 316, if(lt(t,4.6), 316 - (t-1.8)/2.8*196, if(lt(t,8.0), 120 + (t-4.6)/3.4*360, 480 - (t-8.0)/2.5*164)))':y=356[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s3_ux.mp4"`
);

// 5. Scene 4 (8.5s): Consultation Booking Modal UX (Form -> Confirmed KLY-482910)
run(
  `ffmpeg -y -i "${workDir}/frame_brand_ar.png" -vf "\
drawbox=x=0:y=36:w=1280:h=594:color=#0B0C0E@0.65:t=fill,\
drawbox=x=380:y=115:w=520:h=475:color=#FFFFFF@1.0:t=fill,\
drawbox=x=412:y=220:w=220:h=38:color=#F6F7F9@1.0:t=fill,\
drawbox=x=412:y=220:w=220:h=38:color=#D8D9DE@1.0:t=1,\
drawbox=x=648:y=220:w=220:h=38:color=#F6F7F9@1.0:t=fill,\
drawbox=x=648:y=220:w=220:h=38:color=#D8D9DE@1.0:t=1,\
drawbox=x=412:y=292:w=220:h=38:color=#F6F7F9@1.0:t=fill,\
drawbox=x=412:y=292:w=220:h=38:color=#D8D9DE@1.0:t=1,\
drawbox=x=648:y=292:w=220:h=38:color=#F6F7F9@1.0:t=fill,\
drawbox=x=648:y=292:w=220:h=38:color=#D8D9DE@1.0:t=1,\
drawbox=x=412:y=364:w=220:h=38:color=#F6F7F9@1.0:t=fill,\
drawbox=x=412:y=364:w=220:h=38:color=#D8D9DE@1.0:t=1,\
drawbox=x=648:y=364:w=106:h=38:color=#F6F7F9@1.0:t=fill,\
drawbox=x=762:y=364:w=106:h=38:color=#1A1A1D@1.0:t=fill,\
drawbox=x=412:y=498:w=456:h=46:color=#1A1A1D@1.0:t=fill" -frames:v 1 "${workDir}/frame_book_form.png"`
);

run(
  `ffmpeg -y -i "${workDir}/frame_brand_ar.png" -vf "\
drawbox=x=0:y=36:w=1280:h=594:color=#0B0C0E@0.65:t=fill,\
drawbox=x=380:y=135:w=520:h=430:color=#FFFFFF@1.0:t=fill,\
drawbox=x=618:y=176:w=44:h=44:color=#1A1A1D@1.0:t=fill,\
drawbox=x=420:y=320:w=440:h=130:color=#F6F7F9@1.0:t=fill,\
drawbox=x=420:y=320:w=440:h=130:color=#D8D9DE@1.0:t=1,\
drawbox=x=560:y=486:w=160:h=42:color=#1A1A1D@1.0:t=fill" -frames:v 1 "${workDir}/frame_book_done.png"`
);

run(
  `ffmpeg -y -loop 1 -i "${workDir}/frame_book_form.png" -i "${workDir}/cursor.png" -t 4.5 -filter_complex "[0:v][1:v]overlay=x='540+t*22':y='430+t*20'[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4a.mp4"`
);
run(
  `ffmpeg -y -loop 1 -i "${workDir}/frame_book_done.png" -i "${workDir}/cursor.png" -t 4.5 -filter_complex "[0:v][1:v]overlay=x='640':y='504'[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4b.mp4"`
);
run(
  `ffmpeg -y -i "${workDir}/s4a.mp4" -i "${workDir}/s4b.mp4" -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.4:offset=4.1[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4_ux.mp4"`
);

// 6. Scene 5 (5s): Closing Pitch Card
run(
  `ffmpeg -y -f lavfi -i color=c=#111214:s=1280x720:d=5 -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s5_ux.mp4"`
);

// Concatenate all 5 UX walkthrough scenes
// s1=7.5, s2=6.5, s3=10.5, s4=8.6, s5=5.0 -> offsets: 7.1, 13.2, 23.3, 31.5 -> total ~36.1s
run(
  `ffmpeg -y -i "${workDir}/s1_ux.mp4" -i "${workDir}/s2_ux.mp4" -i "${workDir}/s3_ux.mp4" -i "${workDir}/s4_ux.mp4" -i "${workDir}/s5_ux.mp4" -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.4:offset=7.1[v01];[v01][2:v]xfade=transition=fade:duration=0.4:offset=13.2[v02];[v02][3:v]xfade=transition=fade:duration=0.4:offset=23.3[v03];[v03][4:v]xfade=transition=fade:duration=0.4:offset=31.5[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/ux_silent.mp4"`
);

// 7. ASS Overlay Text: Real UI labels inside the browser frame + Arabic Client-Pitch UX Captions at the bottom!
const assContent = `[Script Info]
Title: KLYKIUM UX Walkthrough Demo
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: UrlText,Noto Sans,13,&H00686B72,&H000000FF,&H00FFFFFF,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: LogoSmall,Noto Sans,17,&H00111214,&H000000FF,&H00F1F2F4,&H00000000,1,0,0,0,100,100,3,0,1,0,0,4,0,0,0,1
Style: NavWhite,Noto Sans,13,&H00FFFFFF,&H000000FF,&H001A1A1D,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: NavDark,Noto Sans,13,&H005A5A60,&H000000FF,&H00E6E7EA,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: NavArWhite,Noto Sans Arabic,14,&H00FFFFFF,&H000000FF,&H001A1A1D,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: NavArDark,Noto Sans Arabic,14,&H005A5A60,&H000000FF,&H00E6E7EA,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: SplitWordBlack,Noto Sans,124,&H00141416,&H000000FF,&H00EBEDF0,&H00000000,1,0,0,0,100,100,12,0,1,0,0,6,0,0,0,1
Style: SplitWordWhite,Noto Sans,124,&H00FFFFFF,&H000000FF,&H00111214,&H00000000,1,0,0,0,100,100,12,0,1,0,0,4,0,0,0,1
Style: CardH1,Noto Sans,36,&H001A1A1D,&H000000FF,&H00EBEDF0,&H00000000,0,0,0,0,100,100,0,0,1,0,0,4,0,0,0,1
Style: CardH1Ar,Noto Kufi Arabic,34,&H001A1A1D,&H000000FF,&H00EBEDF0,&H00000000,0,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: CardLead,Noto Sans,22,&H00FFFFFF,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,4,0,0,0,1
Style: CardLeadAr,Noto Sans Arabic,22,&H00FFFFFF,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: CardBody,Noto Sans,15,&H00A8ABB2,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,4,0,0,0,1
Style: CardBodyAr,Noto Sans Arabic,17,&H00B5B8C0,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: KickerSm,Noto Sans,13,&H007D8088,&H000000FF,&H00EAECF0,&H00000000,0,0,0,0,100,100,2,0,1,0,0,6,0,0,0,1
Style: BodySmAr,Noto Sans Arabic,18,&H005A5D64,&H000000FF,&H00EAECF0,&H00000000,0,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: BadgeDark,Noto Sans Arabic,13,&H001A1A1D,&H000000FF,&H00FFFFFF,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: BadgeLight,Noto Sans Arabic,13,&H00FFFFFF,&H000000FF,&H001A1A1D,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: ModalTitle,Noto Kufi Arabic,22,&H001A1A1D,&H000000FF,&H00FFFFFF,&H00000000,1,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: ModalLabel,Noto Sans Arabic,12,&H00686B72,&H000000FF,&H00FFFFFF,&H00000000,1,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: ModalText,Noto Sans Arabic,14,&H001A1A1D,&H000000FF,&H00F6F7F9,&H00000000,0,0,0,0,100,100,0,0,1,0,0,6,0,0,0,1
Style: ModalCenterTitle,Noto Kufi Arabic,22,&H001A1A1D,&H000000FF,&H00FFFFFF,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: ModalCenterText,Noto Sans Arabic,15,&H00484B52,&H000000FF,&H00F6F7F9,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: PitchTitle,Noto Kufi Arabic,24,&H00FFFFFF,&H000000FF,&H00111214,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: PitchSub,Noto Sans Arabic,18,&H00C8CCD4,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
; Persistent browser URL bar (0:00 - 0:31.5)
Dialogue: 0,0:00:00.00,0:00:31.50,UrlText,,0,0,0,,{\\pos(640,18)}klykium.clinic

; ==== SCENE 1: English Brand Story UX (0:00 - 0:07.1) ====
Dialogue: 0,0:00:00.00,0:00:07.10,LogoSmall,,0,0,0,,{\\pos(36,64)}KLYKIUM
Dialogue: 0,0:00:00.00,0:00:07.10,NavWhite,,0,0,0,,{\\pos(457,64)}Home
Dialogue: 0,0:00:00.00,0:00:07.10,NavDark,,0,0,0,,{\\pos(545,64)}About us
Dialogue: 0,0:00:00.00,0:00:07.10,NavDark,,0,0,0,,{\\pos(626,64)}Services
Dialogue: 0,0:00:00.00,0:00:07.10,NavDark,,0,0,0,,{\\pos(715,64)}Our Doctors
Dialogue: 0,0:00:00.00,0:00:07.10,NavDark,,0,0,0,,{\\pos(810,64)}Reviews
Dialogue: 0,0:00:00.00,0:00:07.10,NavWhite,,0,0,0,,{\\pos(1132,64)}Book a Consultation  ›
Dialogue: 0,0:00:00.00,0:00:07.10,UrlText,,0,0,0,,{\\pos(988,64)}EN ▾
Dialogue: 0,0:00:00.00,0:00:07.10,SplitWordBlack,,0,0,0,,{\\pos(616,178)}KLYK
Dialogue: 0,0:00:00.00,0:00:07.10,SplitWordWhite,,0,0,0,,{\\pos(662,178)}IUM
Dialogue: 0,0:00:00.00,0:00:07.10,CardH1,,0,0,0,,{\\pos(82,340)}Other clinics smile\\NWe {\\i1}show{\\i0} teeth
Dialogue: 0,0:00:00.00,0:00:07.10,CardLead,,0,0,0,,{\\pos(694,395)}Named after the canine\\Ntooth, built for smiles\\Nyou don't cover with\\Nyour hand.
Dialogue: 0,0:00:00.00,0:00:07.10,CardBody,,0,0,0,,{\\pos(694,552)}A polite smile hides more than it shows. We treat, align and\\Nrestore your teeth until laughing out loud feels natural again.
Dialogue: 0,0:00:00.15,0:00:07.00,PitchTitle,,0,0,0,,{\\fad(250,200)\\pos(640,660)}${rtl('تجربة المستخدم 01 · انطباع بصري فاخر وهوية علامة واضحة من اللحظة الأولى')}
Dialogue: 0,0:00:00.25,0:00:07.00,PitchSub,,0,0,0,,{\\fad(250,200)\\pos(640,694)}${rtl('تنقّل واضح بين الأقسام وتفاعل مباشر مع قصة العيادة والفيديو التعريفي')}

; ==== SCENE 2: Arabic RTL Switch UX (0:07.1 - 0:13.2) ====
Dialogue: 0,0:00:07.10,0:00:13.20,LogoSmall,,0,0,0,,{\\pos(1136,64)}KLYKIUM
Dialogue: 0,0:00:07.10,0:00:13.20,NavArWhite,,0,0,0,,{\\pos(823,64)}${rtl('الرئيسية')}
Dialogue: 0,0:00:07.10,0:00:13.20,NavArDark,,0,0,0,,{\\pos(735,64)}${rtl('من نحن')}
Dialogue: 0,0:00:07.10,0:00:13.20,NavArDark,,0,0,0,,{\\pos(652,64)}${rtl('الخدمات')}
Dialogue: 0,0:00:07.10,0:00:13.20,NavArDark,,0,0,0,,{\\pos(568,64)}${rtl('أطباؤنا')}
Dialogue: 0,0:00:07.10,0:00:13.20,NavArDark,,0,0,0,,{\\pos(480,64)}${rtl('النتائج')}
Dialogue: 0,0:00:07.10,0:00:13.20,NavArWhite,,0,0,0,,{\\pos(128,64)}‹  ${rtl('احجز استشارة')}
Dialogue: 0,0:00:07.10,0:00:13.20,BadgeDark,,0,0,0,,{\\pos(253,64)}ع ▾
Dialogue: 0,0:00:07.10,0:00:13.20,SplitWordBlack,,0,0,0,,{\\pos(616,178)}KLYK
Dialogue: 0,0:00:07.10,0:00:13.20,SplitWordWhite,,0,0,0,,{\\pos(662,178)}IUM
Dialogue: 0,0:00:07.10,0:00:13.20,CardH1Ar,,0,0,0,,{\\pos(584,340)}${rtl('العيادات الأخرى تبتسم')}\\N${rtl('ونحن نُظهر جودة الأسنان')}
Dialogue: 0,0:00:07.10,0:00:13.20,CardLeadAr,,0,0,0,,{\\pos(926,395)}${rtl('سُمّيت على اسم الناب،')}\\N${rtl('وصُممت لابتسامات لا')}\\N${rtl('تضطر لإخفائها بيدك.')}
Dialogue: 0,0:00:07.10,0:00:13.20,CardBodyAr,,0,0,0,,{\\pos(1200,545)}${rtl('الابتسامة المتكلّفة تخفي أكثر مما تُظهر. نحن نعالج ونقوّم ونرمّم أسنانك')}\\N${rtl('حتى يعود الضحك طبيعياً من جديد — بلا فلاتر ولا إخفاء.')}
Dialogue: 0,0:00:07.25,0:00:13.10,PitchTitle,,0,0,0,,{\\fad(250,200)\\pos(640,660)}${rtl('تجربة المستخدم 02 · تبديل فوري للغة العربية')}
Dialogue: 0,0:00:07.35,0:00:13.10,PitchSub,,0,0,0,,{\\fad(250,200)\\pos(640,694)}${rtl('واجهة عربية متكاملة باتجاه من اليمين إلى اليسار مع ثبات الهوية البصرية')}

; ==== SCENE 3: Before/After Interactive Slider Drag UX (0:13.2 - 0:23.3) ====
Dialogue: 0,0:00:13.20,0:00:23.30,LogoSmall,,0,0,0,,{\\pos(1136,64)}KLYKIUM
Dialogue: 0,0:00:13.20,0:00:23.30,NavArWhite,,0,0,0,,{\\pos(480,64)}${rtl('النتائج')}
Dialogue: 0,0:00:13.20,0:00:23.30,NavArDark,,0,0,0,,{\\pos(823,64)}${rtl('الرئيسية')}
Dialogue: 0,0:00:13.20,0:00:23.30,NavArWhite,,0,0,0,,{\\pos(128,64)}‹  ${rtl('احجز استشارة')}
Dialogue: 0,0:00:13.20,0:00:23.30,KickerSm,,0,0,0,,{\\pos(584,155)}${ltr('04  |')}  ${rtl('قبل / بعد')}
Dialogue: 0,0:00:13.20,0:00:23.30,CardH1Ar,,0,0,0,,{\\pos(584,230)}${rtl('شاهد الفرق')}\\N${rtl('بنفسك')}
Dialogue: 0,0:00:13.20,0:00:23.30,BodySmAr,,0,0,0,,{\\pos(584,335)}${rtl('اسحب المؤشر للمقارنة بين الابتسامة التي دخل')}\\N${rtl('بها مرضانا والابتسامة التي غادروا بها.')}
Dialogue: 0,0:00:13.20,0:00:23.30,BadgeDark,,0,0,0,,{\\pos(695,587)}${rtl('قبل')}
Dialogue: 0,0:00:13.20,0:00:23.30,BadgeLight,,0,0,0,,{\\pos(1197,587)}${rtl('بعد')}
Dialogue: 0,0:00:13.35,0:00:23.20,PitchTitle,,0,0,0,,{\\fad(250,200)\\pos(640,660)}${rtl('تجربة المستخدم 03 · السحب التفاعلي للمقارنة قبل وبعد')}
Dialogue: 0,0:00:13.45,0:00:23.20,PitchSub,,0,0,0,,{\\fad(250,200)\\pos(640,694)}${rtl('إقناع بصري فوري للزائر يرفع معدل الثقة في جودة النتائج')}

; ==== SCENE 4: Consultation Booking UX (0:23.3 - 0:31.5) ====
Dialogue: 0,0:00:23.30,0:00:27.40,ModalTitle,,0,0,0,,{\\pos(866,156)}${rtl('حجز استشارة طبية')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalLabel,,0,0,0,,{\\pos(866,204)}${rtl('الاسم الكامل')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalLabel,,0,0,0,,{\\pos(630,204)}${rtl('رقم الهاتف أو البريد')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalText,,0,0,0,,{\\pos(854,239)}${rtl('سارة المنصور')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalText,,0,0,0,,{\\pos(620,239)}${ltr('+966 55 123 4567')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalLabel,,0,0,0,,{\\pos(866,276)}${rtl('فرع العيادة')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalLabel,,0,0,0,,{\\pos(630,276)}${rtl('الخدمة المطلوبة')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalText,,0,0,0,,{\\pos(854,311)}${rtl('لندن — ماريليبون')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalText,,0,0,0,,{\\pos(620,311)}${rtl('تبييض وقشور خزفية')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalLabel,,0,0,0,,{\\pos(866,348)}${rtl('الوقت المفضل')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalLabel,,0,0,0,,{\\pos(630,348)}${rtl('التاريخ المفضل')}
Dialogue: 0,0:00:23.30,0:00:27.40,ModalText,,0,0,0,,{\\pos(620,383)}${ltr('2026-12-18')}
Dialogue: 0,0:00:23.30,0:00:27.40,BadgeDark,,0,0,0,,{\\pos(701,383)}${rtl('09:30 ص')}
Dialogue: 0,0:00:23.30,0:00:27.40,NavWhite,,0,0,0,,{\\pos(815,383)}${rtl('11:00 ص')}
Dialogue: 0,0:00:23.30,0:00:27.40,NavWhite,,0,0,0,,{\\pos(640,521)}${rtl('تأكيد طلب الاستشارة')}
Dialogue: 0,0:00:27.40,0:00:31.50,NavWhite,,0,0,0,,{\\pos(640,198)}✓
Dialogue: 0,0:00:27.40,0:00:31.50,ModalCenterTitle,,0,0,0,,{\\pos(640,262)}${rtl('تم تسجيل طلب الاستشارة بنجاح')}
Dialogue: 0,0:00:27.40,0:00:31.50,ModalCenterText,,0,0,0,,{\\pos(640,355)}${rtl('رقم المرجع:')}  ${ltr('KLY-482910')}
Dialogue: 0,0:00:27.40,0:00:31.50,ModalCenterText,,0,0,0,,{\\pos(640,400)}${rtl('شكراً لك، سارة المنصور — موعدك في لندن — ماريليبون')}
Dialogue: 0,0:00:27.40,0:00:31.50,NavWhite,,0,0,0,,{\\pos(640,507)}${rtl('إغلاق')}
Dialogue: 0,0:00:23.45,0:00:31.40,PitchTitle,,0,0,0,,{\\fad(250,200)\\pos(640,660)}${rtl('تجربة المستخدم 04 · رحلة حجز موعد في ثوانٍ معدودة')}
Dialogue: 0,0:00:23.55,0:00:31.40,PitchSub,,0,0,0,,{\\fad(250,200)\\pos(640,694)}${rtl('تحقق فوري من البيانات، اختيار التاريخ والوقت، وإصدار رقم مرجعي للعميل')}

; ==== SCENE 5: Closing Pitch Frame (0:31.5 - 0:36.1) ====
Dialogue: 0,0:00:31.70,0:00:36.00,SplitWordWhite,,0,0,0,,{\\fad(350,300)\\pos(330,255)}KLYKIUM
Dialogue: 0,0:00:31.90,0:00:36.00,PitchTitle,,0,0,0,,{\\fad(350,300)\\pos(640,375)}${rtl('تصميم وتجربة مستخدم متكاملة جاهزة لتحويل الزوار إلى عملاء')}
Dialogue: 0,0:00:32.10,0:00:36.00,PitchSub,,0,0,0,,{\\fad(350,300)\\pos(640,435)}${rtl('ثنائي اللغة (عربي / إنجليزي / فرنسي)  ·  مقارنة تفاعلية  ·  نظام حجز مواعيد')}
`;

fs.writeFileSync(`${workDir}/ux_captions.ass`, assContent, 'utf8');

// Ambient soft modern UX demo background music
run(
  `ffmpeg -y -f lavfi -i "aevalsrc='0.025*sin(2*PI*220.0*t)+0.018*sin(2*PI*277.18*t)+0.015*sin(2*PI*329.63*t)+0.010*sin(2*PI*440.0*t)*exp(-0.15*mod(t,4.5))':s=44100:d=36.5" -af "lowpass=f=700,afade=t=in:st=0:d=1.5,afade=t=out:st=33.0:d=3.5" -c:a aac -b:a 128k "${workDir}/ux_audio.m4a"`
);

// Burn ASS UI + Pitch overlays + audio
run(
  `ffmpeg -y -i "${workDir}/ux_silent.mp4" -i "${workDir}/ux_audio.m4a" -vf "ass=${workDir}/ux_captions.ass" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart "${outVideo}"`
);

// Extract verification frames
fs.mkdirSync(`${workDir}/verify`, { recursive: true });
for (const [name, ts] of [
  ['u1-en', '00:03.5'],
  ['u2-ar', '00:09.5'],
  ['u3-slider', '00:18.5'],
  ['u4-book', '00:25.0'],
  ['u5-done', '00:29.5'],
]) {
  run(`ffmpeg -y -ss ${ts} -i "${outVideo}" -vframes 1 "${workDir}/verify/${name}.png"`);
}

console.log('Built UX walkthrough demo video:', outVideo);
