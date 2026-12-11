import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const workDir = path.resolve('tmp-video');
fs.mkdirSync(workDir, { recursive: true });

const origVideo = 'public/assets/aistudio/flower-king-2-3d-showcase_d22cfd38.mp4';
const outVideo = 'public/flower-king-2-presentation-video.mp4';

function run(cmd) {
  execSync(cmd, { stdio: 'inherit' });
}

// Helper: wrap LTR segments (brand names, numbers, English terms) cleanly inside RTL Arabic
const ltr = (s) => `\u202A${s}\u202C`;
const rtl = (s) => `\u202B${s}\u202C`;

// 1. Build structured executive dark & light cards for Scenes 5 & 6 (1280x720)
run(
  `ffmpeg -y -f lavfi -i color=c=#170F14:s=1280x720:d=8 -vf "drawbox=x=56:y=56:w=1168:h=608:color=#24171F@1.0:t=fill,drawbox=x=56:y=56:w=1168:h=608:color=#8B1D4A@0.65:t=2,drawbox=x=56:y=56:w=1168:h=6:color=#8B1D4A@1.0:t=fill,drawbox=x=96:y=265:w=1088:h=104:color=#FFFFFF@0.05:t=fill,drawbox=x=96:y=385:w=1088:h=104:color=#FFFFFF@0.05:t=fill,drawbox=x=96:y=505:w=1088:h=104:color=#FFFFFF@0.05:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/bg_dark_panel.mp4"`
);

run(
  `ffmpeg -y -f lavfi -i color=c=#F6EFEA:s=1280x720:d=8 -vf "drawbox=x=56:y=56:w=1168:h=608:color=#FFFFFF@1.0:t=fill,drawbox=x=56:y=56:w=1168:h=608:color=#8B1D4A@0.25:t=2,drawbox=x=56:y=56:w=1168:h=6:color=#8B1D4A@1.0:t=fill,drawbox=x=96:y=265:w=1088:h=104:color=#FAF5F2@1.0:t=fill,drawbox=x=96:y=385:w=1088:h=104:color=#FAF5F2@1.0:t=fill,drawbox=x=96:y=505:w=1088:h=104:color=#FAF5F2@1.0:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/bg_light_panel.mp4"`
);

// 2. Ken Burns image clips from authentic screenshots (1280x720, 25fps)
run(
  `ffmpeg -y -loop 1 -i public/screenshots/01-hero-fr.png -t 7 -vf "scale=1408:792,zoompan=z='min(zoom+0.0012,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=175:s=1280x720:fps=25,drawbox=x=0:y=0:w=1280:h=720:color=#170F14@0.72:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s1_raw.mp4"`
);

run(
  `ffmpeg -y -loop 1 -i public/screenshots/02-hero-ar.png -t 8 -vf "scale=1408:792,zoompan=z='1.08-0.0008*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=200:s=1280x720:fps=25,drawbox=x=0:y=535:w=1280:h=185:color=#170F14@0.90:t=fill,drawbox=x=0:y=533:w=1280:h=3:color=#8B1D4A@1.0:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s2_raw.mp4"`
);

run(
  `ffmpeg -y -ss 00:02.0 -t 7.5 -i "${origVideo}" -vf "scale=1280:720,drawbox=x=0:y=545:w=1280:h=175:color=#170F14@0.92:t=fill,drawbox=x=0:y=543:w=1280:h=3:color=#8B1D4A@1.0:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s3_part1.mp4"`
);
run(
  `ffmpeg -y -loop 1 -i public/screenshots/05-3d-atelier-evening.png -t 2.5 -vf "scale=1280:720,drawbox=x=0:y=545:w=1280:h=175:color=#170F14@0.92:t=fill,drawbox=x=0:y=543:w=1280:h=3:color=#8B1D4A@1.0:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s3_part2.mp4"`
);
run(
  `ffmpeg -y -i "${workDir}/s3_part1.mp4" -i "${workDir}/s3_part2.mp4" -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s3_raw.mp4"`
);

run(
  `ffmpeg -y -loop 1 -i public/screenshots/06-wedding-catalog.png -t 4.5 -vf "scale=1408:792,zoompan=z='min(zoom+0.001,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=113:s=1280x720:fps=25,drawbox=x=0:y=545:w=1280:h=175:color=#170F14@0.92:t=fill,drawbox=x=0:y=543:w=1280:h=3:color=#8B1D4A@1.0:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4_a.mp4"`
);
run(
  `ffmpeg -y -loop 1 -i public/screenshots/08-product-modal-3d.png -t 4.5 -vf "scale=1408:792,zoompan=z='min(zoom+0.001,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=113:s=1280x720:fps=25,drawbox=x=0:y=545:w=1280:h=175:color=#170F14@0.92:t=fill,drawbox=x=0:y=543:w=1280:h=3:color=#8B1D4A@1.0:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4_b.mp4"`
);
run(
  `ffmpeg -y -i "${workDir}/s4_a.mp4" -i "${workDir}/s4_b.mp4" -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.5:offset=4.0[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4_raw.mp4"`
);

run(
  `ffmpeg -y -i "${workDir}/bg_dark_panel.mp4" -t 8 -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s5_raw.mp4"`
);
run(
  `ffmpeg -y -i "${workDir}/bg_light_panel.mp4" -t 8 -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s6_raw.mp4"`
);

run(
  `ffmpeg -y -loop 1 -i public/screenshots/02-hero-ar.png -t 8 -vf "scale=1408:792,zoompan=z='min(zoom+0.0012,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=200:s=1280x720:fps=25,drawbox=x=0:y=0:w=1280:h=720:color=#170F14@0.80:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s7_raw.mp4"`
);

// 3. Concatenate with smooth 0.5s crossfades
run(
  `ffmpeg -y -i "${workDir}/s1_raw.mp4" -i "${workDir}/s2_raw.mp4" -i "${workDir}/s3_raw.mp4" -i "${workDir}/s4_raw.mp4" -i "${workDir}/s5_raw.mp4" -i "${workDir}/s6_raw.mp4" -i "${workDir}/s7_raw.mp4" -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.5:offset=6.5[v01];[v01][2:v]xfade=transition=fade:duration=0.5:offset=14.0[v02];[v02][3:v]xfade=transition=fade:duration=0.5:offset=23.0[v03];[v03][4:v]xfade=transition=fade:duration=0.5:offset=30.5[v04];[v04][5:v]xfade=transition=fade:duration=0.5:offset=37.5[v05];[v05][6:v]xfade=transition=fade:duration=0.5:offset=44.5[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/video_silent.mp4"`
);

// 4. Write clean ASS subtitles with proper BiDi markers so Arabic + numbers + English brand names never flip
const assContent = `[Script Info]
Title: Flower King 2 Presentation Video
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Kicker,Noto Sans Arabic,26,&H00C2A8E9,&H000000FF,&H00170F14,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,80,80,40,1
Style: HeroTitle,Noto Kufi Arabic,60,&H00FFFFFF,&H000000FF,&H00170F14,&H80000000,1,0,0,0,100,100,0,0,1,1,1,5,80,80,40,1
Style: HeroSub,Noto Sans Arabic,30,&H00F2F5FA,&H000000FF,&H00170F14,&H80000000,0,0,0,0,100,100,0,0,1,1,1,5,100,100,40,1
Style: LowerTitle,Noto Kufi Arabic,34,&H00FFFFFF,&H000000FF,&H00170F14,&H00000000,1,0,0,0,100,100,0,0,1,0,0,2,60,60,96,1
Style: LowerSub,Noto Sans Arabic,24,&H00E0D5DC,&H000000FF,&H00170F14,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,60,60,42,1
Style: DarkCardKicker,Noto Sans Arabic,22,&H00C2A8E9,&H000000FF,&H00170F14,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,100,100,20,1
Style: DarkCardTitle,Noto Kufi Arabic,44,&H00FFFFFF,&H000000FF,&H00170F14,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,100,100,20,1
Style: DarkCardRow,Noto Sans Arabic,28,&H00F5EEF2,&H000000FF,&H00170F14,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,120,120,20,1
Style: LightCardKicker,Noto Sans Arabic,22,&H004A1D8B,&H000000FF,&H00FFFFFF,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,100,100,20,1
Style: LightCardTitle,Noto Kufi Arabic,44,&H0018141C,&H000000FF,&H00FFFFFF,&H00000000,1,0,0,0,100,100,0,0,1,0,0,5,100,100,20,1
Style: LightCardRow,Noto Sans Arabic,28,&H0018141C,&H000000FF,&H00FFFFFF,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,120,120,20,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
; Scene 1: Cover (0:00 - 0:06.5)
Dialogue: 0,0:00:00.30,0:00:06.40,Kicker,,0,0,0,,{\\fad(400,400)\\pos(640,210)}عرض استراتيجي للنمو الرقمي والأعمال
Dialogue: 0,0:00:00.45,0:00:06.40,HeroTitle,,0,0,0,,{\\fad(450,400)\\pos(640,295)}${ltr('Flower King 2')}
Dialogue: 0,0:00:00.60,0:00:06.40,HeroTitle,,0,0,0,,{\\fad(450,400)\\pos(640,370)}ملك الورد الطبيعي
Dialogue: 0,0:00:00.85,0:00:06.40,HeroSub,,0,0,0,,{\\fad(500,400)\\pos(640,460)}أكثر من مجرد متجر إلكتروني — منصة متكاملة لزيادة المبيعات وبناء العلامة

; Scene 2: Multilingual & Brand Trust (0:06.5 - 0:14.0)
Dialogue: 0,0:00:06.80,0:00:13.80,LowerTitle,,0,0,0,,{\\fad(350,350)}${rtl('هوية فاخرة بثلاث لغات: العربية والفرنسية والإنجليزية')}
Dialogue: 0,0:00:07.00,0:00:13.80,LowerSub,,0,0,0,,{\\fad(350,350)}${rtl('واجهة حية للمتجر الحقيقي تعزز ثقة العملاء وتصل لجمهور أوسع على مدار الساعة')}

; Scene 3: 3D Bouquet Atelier (0:14.0 - 0:23.0)
Dialogue: 0,0:00:14.30,0:00:22.80,LowerTitle,,0,0,0,,{\\fad(350,350)}${rtl('استوديو الباقات ثلاثي الأبعاد بتدوير 360 درجة')}
Dialogue: 0,0:00:14.50,0:00:22.80,LowerSub,,0,0,0,,{\\fad(350,350)}${rtl('تخصيص الحجم والتغليف والإضاءة قبل الشراء لإزالة التردد ورفع معدل التحويل')}

; Scene 4: Bridal, Car Decor & AOV Upsells (0:23.0 - 0:30.5)
Dialogue: 0,0:00:23.30,0:00:30.30,LowerTitle,,0,0,0,,{\\fad(350,350)}${rtl('فرص مبيعات أعلى · باقات العروس وتزيين السيارات')}
Dialogue: 0,0:00:23.50,0:00:30.30,LowerSub,,0,0,0,,{\\fad(350,350)}${rtl('ترقية تلقائية لقيمة الطلب من 218 دولار إلى 283 دولار مع بطاقة إهداء وطلب عبر واتساب')}

; Scene 5: Google SEO & Digital Marketing (0:30.5 - 0:37.5)
Dialogue: 0,0:00:30.70,0:00:37.30,DarkCardKicker,,0,0,0,,{\\fad(350,350)\\pos(640,120)}${rtl('المرحلة المقترحة · محركات البحث والتسويق الرقمي')}
Dialogue: 0,0:00:30.80,0:00:37.30,DarkCardTitle,,0,0,0,,{\\fad(350,350)\\pos(640,185)}${rtl('الظهور على محرك البحث وتكامل التسويق')}
Dialogue: 0,0:00:31.00,0:00:37.30,DarkCardRow,,0,0,0,,{\\fad(350,350)\\pos(640,317)}${rtl('1. استهداف عمليات البحث مثل: "محل ورد قريب مني" و "شراء ورد أونلاين"')}
Dialogue: 0,0:00:31.20,0:00:37.30,DarkCardRow,,0,0,0,,{\\fad(350,350)\\pos(640,437)}${rtl('2. ربط إعلانات إنستغرام وفيسبوك والمواسم مباشرة بصفحات الباقات ثلاثية الأبعاد')}
Dialogue: 0,0:00:31.40,0:00:37.30,DarkCardRow,,0,0,0,,{\\fad(350,350)\\pos(640,557)}${rtl('3. بناء زيارات عضوية مستدامة تقلل الاعتماد الدائم على الإعلانات الممولة')}

; Scene 6: Analytics & Roadmap (0:37.5 - 0:44.5)
Dialogue: 0,0:00:37.70,0:00:44.30,LightCardKicker,,0,0,0,,{\\fad(350,350)\\pos(640,120)}${rtl('القياس والمتابعة · خطة العمل المرحلية')}
Dialogue: 0,0:00:37.80,0:00:44.30,LightCardTitle,,0,0,0,,{\\fad(350,350)\\pos(640,185)}${rtl('قياس الأداء وخارطة النمو على 4 مراحل')}
Dialogue: 0,0:00:38.00,0:00:44.30,LightCardRow,,0,0,0,,{\\fad(350,350)\\pos(640,317)}${rtl('• ربط تحليلات غوغل وأدوات مشرفي المواقع لقياس الزوار ونقرات واتساب')}
Dialogue: 0,0:00:38.20,0:00:44.30,LightCardRow,,0,0,0,,{\\fad(350,350)\\pos(640,437)}${rtl('• متابعة مشاهدات المنتجات والطلبات الفعلية ومعدل التحويل ومتوسط السلة')}
Dialogue: 0,0:00:38.40,0:00:44.30,LightCardRow,,0,0,0,,{\\fad(350,350)\\pos(640,557)}${rtl('• التنفيذ: تحسين الإطلاق · أساسيات الظهور · التسويق · التوسع المستمر')}

; Scene 7: Closing (0:44.5 - 0:52.0)
Dialogue: 0,0:00:44.80,0:00:51.80,Kicker,,0,0,0,,{\\fad(400,300)\\pos(640,195)}${ltr('Flower King 2')}
Dialogue: 0,0:00:45.00,0:00:51.80,HeroTitle,,0,0,0,,{\\fad(450,300)\\pos(640,295)}${rtl('أكثر من مجرد موقع... منصة نمو رقمي')}
Dialogue: 0,0:00:45.30,0:00:51.80,HeroSub,,0,0,0,,{\\fad(450,300)\\pos(640,390)}${rtl('جذب عملاء جدد · زيادة فرص المبيعات · ترسيخ العلامة')}
Dialogue: 0,0:00:45.50,0:00:51.80,Kicker,,0,0,0,,{\\fad(450,300)\\pos(640,460)}${ltr('0774 90 51 50')}  ·  ${rtl('واتساب المتجر')}
`;

fs.writeFileSync(`${workDir}/captions.ass`, assContent, 'utf8');

// 5. Generate subtle warm ambient chord progression pad
run(
  `ffmpeg -y -f lavfi -i "aevalsrc='0.032*sin(2*PI*261.63*t)+0.022*sin(2*PI*329.63*t)+0.018*sin(2*PI*392.00*t)+0.012*sin(2*PI*493.88*t)*exp(-0.08*mod(t,6.5))':s=44100:d=52.5" -af "lowpass=f=850,afade=t=in:st=0:d=2.0,afade=t=out:st=49.0:d=3.5" -c:a aac -b:a 128k "${workDir}/ambient.m4a"`
);

// 6. Burn ASS subtitles + mux audio into final HD MP4
run(
  `ffmpeg -y -i "${workDir}/video_silent.mp4" -i "${workDir}/ambient.m4a" -vf "ass=${workDir}/captions.ass" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart "${outVideo}"`
);

// 7. Extract verification frames
fs.mkdirSync(`${workDir}/verify`, { recursive: true });
for (const [name, ts] of [
  ['v1-cover', '00:03.0'],
  ['v5-seo', '00:34.0'],
  ['v6-analytics', '00:41.0'],
  ['v7-closing', '00:48.5'],
]) {
  run(
    `ffmpeg -y -ss ${ts} -i "${outVideo}" -vframes 1 "${workDir}/verify/${name}.png"`
  );
}
console.log('Rebuilt video successfully.');
