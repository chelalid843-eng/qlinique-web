import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const workDir = path.resolve('tmp-kly-video');
fs.mkdirSync(workDir, { recursive: true });

const molarImg = 'src/assets/images/klykium_tooth_molar_1796847074490.jpg';
const teethRowImg = 'src/assets/images/klykium_teeth_row_1796847076616.jpg';
const smileImg = 'src/assets/images/klykium_smile_macro_1796847076781.jpg';
const dentistImg = 'src/assets/images/klykium_dentist_video_1796847076066.jpg';
const outVideo = 'public/klykium-presentation-video.mp4';

function run(cmd) {
  execSync(cmd, { stdio: 'inherit' });
}

const ltr = (s) => `\u202A${s}\u202C`;
const rtl = (s) => `\u202B${s}\u202C`;

// Scene 1 (6s): Dark obsidian editorial opening with subtle porcelain molar background
run(
  `ffmpeg -y -loop 1 -i "${molarImg}" -t 6 -vf "scale=1408:1056,crop=1408:792:0:120,zoompan=z='min(zoom+0.0014,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=1280x720:fps=25,eq=brightness=-0.12:contrast=1.08,drawbox=x=0:y=0:w=1280:h=720:color=#111214@0.72:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s1.mp4"`
);

// Scene 2 (7s): Clinical Suite & Dentist (cool desaturated grading + lower third bar)
run(
  `ffmpeg -y -loop 1 -i "${dentistImg}" -t 7 -vf "scale=1408:1056,crop=1408:792:0:80,zoompan=z='1.08-0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=175:s=1280x720:fps=25,eq=saturation=0.72:contrast=1.04,drawbox=x=0:y=535:w=1280:h=185:color=#111214@0.90:t=fill,drawbox=x=0:y=533:w=1280:h=2:color=#FFFFFF@0.25:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s2.mp4"`
);

// Scene 3 (7s): 4-Tooth Porcelain Row (cool studio light aesthetic + lower third bar)
run(
  `ffmpeg -y -loop 1 -i "${teethRowImg}" -t 7 -vf "scale=1408:792,zoompan=z='min(zoom+0.0012,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=175:s=1280x720:fps=25,drawbox=x=0:y=535:w=1280:h=185:color=#111214@0.90:t=fill,drawbox=x=0:y=533:w=1280:h=2:color=#FFFFFF@0.25:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s3.mp4"`
);

// Scene 4 (9s): Animated Before -> After Smile Sweep!
// Create Before clip (warmer natural ivory enamel) and After clip (bright pearlescent enamel)
run(
  `ffmpeg -y -loop 1 -i "${smileImg}" -t 9 -vf "scale=1280:960,crop=1280:720:0:120,colorbalance=rs=0.04:gs=0.01:bs=-0.16,eq=brightness=-0.03:contrast=0.98" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/smile_before.mp4"`
);
run(
  `ffmpeg -y -loop 1 -i "${smileImg}" -t 9 -vf "scale=1280:960,crop=1280:720:0:120,eq=brightness=0.05:contrast=1.06:saturation=0.86" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/smile_after.mp4"`
);
// Wipe smoothly from Before to After between t=1.5s and t=6.5s, with a lower-third bar
run(
  `ffmpeg -y -i "${workDir}/smile_before.mp4" -i "${workDir}/smile_after.mp4" -filter_complex "[0:v][1:v]xfade=transition=wipeleft:duration=4.5:offset=1.8,drawbox=x=0:y=545:w=1280:h=175:color=#111214@0.88:t=fill,drawbox=x=0:y=543:w=1280:h=2:color=#FFFFFF@0.25:t=fill[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s4.mp4"`
);

// Scene 5 (7s): Closing CTA Card (#111214 obsidian with subtle molar silhouette)
run(
  `ffmpeg -y -loop 1 -i "${molarImg}" -t 7 -vf "scale=1408:1056,crop=1408:792:0:140,zoompan=z='1.08-0.001*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=175:s=1280x720:fps=25,eq=brightness=-0.15,drawbox=x=0:y=0:w=1280:h=720:color=#111214@0.82:t=fill" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/s5.mp4"`
);

// Concatenate all 5 scenes with 0.5s smooth crossfades
// Durations: 6, 7, 7, 9, 7 -> offsets: 5.5, 12.0, 18.5, 27.0 -> total 34.0s
run(
  `ffmpeg -y -i "${workDir}/s1.mp4" -i "${workDir}/s2.mp4" -i "${workDir}/s3.mp4" -i "${workDir}/s4.mp4" -i "${workDir}/s5.mp4" -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.5:offset=5.5[v01];[v01][2:v]xfade=transition=fade:duration=0.5:offset=12.0[v02];[v02][3:v]xfade=transition=fade:duration=0.5:offset=18.5[v03];[v03][4:v]xfade=transition=fade:duration=0.5:offset=27.0[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 25 "${workDir}/video_silent.mp4"`
);

// Build clean ASS bilingual/Arabic subtitles
const assContent = `[Script Info]
Title: KLYKIUM Presentation Film
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Kicker,Noto Sans Arabic,22,&H00B8BCC4,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,2,0,1,0,0,5,80,80,20,1
Style: HeroWord,Noto Sans,74,&H00FFFFFF,&H000000FF,&H00111214,&H00000000,1,0,0,0,100,100,8,0,1,0,0,5,80,80,20,1
Style: HeroSub,Noto Sans Arabic,30,&H00F1F2F4,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,100,100,20,1
Style: LowerTitle,Noto Kufi Arabic,34,&H00FFFFFF,&H000000FF,&H00111214,&H00000000,1,0,0,0,100,100,0,0,1,0,0,2,60,60,96,1
Style: LowerSub,Noto Sans Arabic,24,&H00B8BCC4,&H000000FF,&H00111214,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,60,60,42,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
; Scene 1 (0:00 - 0:05.5)
Dialogue: 0,0:00:00.25,0:00:05.40,Kicker,,0,0,0,,{\\fad(400,350)\\pos(640,210)}${rtl('عيادة طب وتجميل الأسنان')}
Dialogue: 0,0:00:00.40,0:00:05.40,HeroWord,,0,0,0,,{\\fad(450,350)\\pos(640,315)}${ltr('KLYKIUM')}
Dialogue: 0,0:00:00.70,0:00:05.40,HeroSub,,0,0,0,,{\\fad(450,350)\\pos(640,420)}${ltr('Other clinics smile. We show teeth.')}
Dialogue: 0,0:00:00.90,0:00:05.40,Kicker,,0,0,0,,{\\fad(450,350)\\pos(640,480)}${rtl('العيادات الأخرى تبتسم — ونحن نُظهر جودة الأسنان')}

; Scene 2 (0:05.5 - 0:12.0)
Dialogue: 0,0:00:05.80,0:00:11.80,LowerTitle,,0,0,0,,{\\fad(350,350)}${rtl('ابتسامة طبيعية لا تحتاج إلى إخفائها بيدك')}
Dialogue: 0,0:00:06.00,0:00:11.80,LowerSub,,0,0,0,,{\\fad(350,350)}${rtl('رعاية سريرية دقيقة مستوحاة من بنية السن الطبيعي وجودة التنفيذ')}

; Scene 3 (0:12.0 - 0:18.5)
Dialogue: 0,0:00:12.30,0:00:18.30,LowerTitle,,0,0,0,,{\\fad(350,350)}${rtl('نعالج، نُقوّم، ونُرمم الأسنان بدقة متناهية')}
Dialogue: 0,0:00:12.50,0:00:18.30,LowerSub,,0,0,0,,{\\fad(350,350)}${rtl('نتائج متناغمة تعيد للضحكة عفويتها — بلا فلاتر ولا تزييف')}

; Scene 4 (0:18.5 - 0:27.0)
Dialogue: 0,0:00:18.80,0:00:26.80,LowerTitle,,0,0,0,,{\\fad(350,350)}${rtl('شاهد الفرق بنفسك · قبل وبعد العلاج')}
Dialogue: 0,0:00:19.00,0:00:26.80,LowerSub,,0,0,0,,{\\fad(350,350)}${rtl('مقارنة تفاعلية فورية بين الابتسامة قبل التجميل وبعده')}

; Scene 5 (0:27.0 - 0:34.0)
Dialogue: 0,0:00:27.30,0:00:33.80,HeroWord,,0,0,0,,{\\fad(400,300)\\pos(640,260)}${ltr('KLYKIUM')}
Dialogue: 0,0:00:27.55,0:00:33.80,HeroSub,,0,0,0,,{\\fad(400,300)\\pos(640,365)}${rtl('احجز استشارتك الآن — ابتسامتك بلا قيود')}
Dialogue: 0,0:00:27.80,0:00:33.80,Kicker,,0,0,0,,{\\fad(400,300)\\pos(640,435)}${ltr('Book a Consultation  ·  London  ·  Zurich')}
`;

fs.writeFileSync(`${workDir}/captions.ass`, assContent, 'utf8');

// Ambient warm minimalist piano/pad chord progression (34.5s)
run(
  `ffmpeg -y -f lavfi -i "aevalsrc='0.028*sin(2*PI*220.0*t)+0.020*sin(2*PI*277.18*t)+0.018*sin(2*PI*329.63*t)+0.012*sin(2*PI*440.0*t)*exp(-0.12*mod(t,5.5))':s=44100:d=34.5" -af "lowpass=f=750,afade=t=in:st=0:d=1.8,afade=t=out:st=31.0:d=3.5" -c:a aac -b:a 128k "${workDir}/ambient.m4a"`
);

// Burn ASS captions + mux audio into final MP4
run(
  `ffmpeg -y -i "${workDir}/video_silent.mp4" -i "${workDir}/ambient.m4a" -vf "ass=${workDir}/captions.ass" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart "${outVideo}"`
);

// Verification frames
fs.mkdirSync(`${workDir}/verify`, { recursive: true });
for (const [name, ts] of [
  ['k1-open', '00:02.5'],
  ['k2-clinic', '00:08.5'],
  ['k3-row', '00:15.0'],
  ['k4-wipe', '00:22.5'],
  ['k5-close', '00:30.5'],
]) {
  run(
    `ffmpeg -y -ss ${ts} -i "${outVideo}" -vframes 1 "${workDir}/verify/${name}.png"`
  );
}

console.log('Built KLYKIUM presentation video:', outVideo);
