import pathlib, subprocess, re, json, shutil
root=pathlib.Path('outputs/module9-assignment2')
ff=str(pathlib.Path('work/video-tools/package/ffmpeg.exe').resolve())
reports=[]
for i in range(1,8):
    src=pathlib.Path(f'C:/Users/Amin/Desktop/voice{i}.ogg')
    shutil.copy2(src,root/'recordings'/src.name)
    probe=subprocess.run([ff,'-hide_banner','-c:a','libopus','-i',str(src),'-af','silencedetect=noise=-45dB:d=0.25','-f','null','NUL'],capture_output=True,text=True).stderr
    h,m,s=map(float,re.search(r'Duration: (\d+):(\d+):([\d.]+)',probe).groups()); duration=h*3600+m*60+s
    starts=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',probe)]
    ends=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',probe)]
    start=max(0,ends[0]-.12) if starts and starts[0]<.05 and ends else 0
    end=max(start+.5,starts[-1]+.18) if starts and ends and ends[-1]>=duration-.08 else duration
    length=end-start
    base=f'atrim=start={start}:end={end},asetpts=PTS-STARTPTS'
    analysis=subprocess.run([ff,'-hide_banner','-c:a','libopus','-i',str(src),'-af',base+',loudnorm=I=-18:TP=-2:LRA=7:print_format=json','-f','null','NUL'],capture_output=True,text=True,check=True).stderr
    values=json.loads(analysis[analysis.rfind('{'):analysis.rfind('}')+1])
    norm='loudnorm=I=-18:TP=-2:LRA=7:measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}:measured_thresh={input_thresh}:offset={target_offset}:linear=true'.format(**values)
    target=root/f'site/media/voice{i}.mp3'
    subprocess.run([ff,'-y','-hide_banner','-loglevel','error','-c:a','libopus','-i',str(src),'-af',base+','+norm+f',afade=t=in:d=0.035,afade=t=out:st={max(0,length-.08)}:d=0.08','-ar','44100','-ac','1','-codec:a','libmp3lame','-b:a','112k',str(target)],check=True)
    check=subprocess.run([ff,'-hide_banner','-i',str(target),'-af','loudnorm=I=-18:TP=-2:LRA=7:print_format=json','-f','null','NUL'],capture_output=True,text=True,check=True).stderr
    levels=json.loads(check[check.rfind('{'):check.rfind('}')+1])
    reports.append(dict(scene=i,original=src.name,original_seconds=duration,trim_start=start,trim_end=end,output_seconds=round(length,3),integrated_lufs=levels['input_i'],true_peak_dbtp=levels['input_tp'],bytes=target.stat().st_size))
(root/'sources/narration-analysis.json').write_text(json.dumps(reports,indent=2))
print(json.dumps(reports,indent=2))
