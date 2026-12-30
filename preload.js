const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('musicApi',{openFiles:()=>ipcRenderer.invoke('open-files'),openFolder:()=>ipcRenderer.invoke('open-folder'),readLyrics:p=>ipcRenderer.invoke('read-lyrics',p),toggleLyrics:v=>ipcRenderer.send('lyrics-window',v),updateLyrics:d=>ipcRenderer.send('lyrics-update',d),onLyrics:f=>ipcRenderer.on('lyrics-data',(_,d)=>f(d)),miniControl:a=>ipcRenderer.send('mini-control',a),onMiniControl:f=>ipcRenderer.on('mini-control',(_,a)=>f(a))});


