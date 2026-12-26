import subprocess,glob,sys,numpy as np,sherpa_onnx as s,json
W='/tmp/v/m/sherpa-onnx-whisper-small/';g=lambda p:glob.glob(W+p)[0]
r=s.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),language='es',num_threads=4)
for id in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'/tmp/w/out2/{id}.mp4','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    q=r.create_stream();q.accept_waveform(16000,x);r.decode_stream(q);print(id,'|',q.result.text)
