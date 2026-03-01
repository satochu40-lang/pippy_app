function speakPippy() {
    const text = document.getElementById('note-input').value;
    const uttr = new SpeechSynthesisUtterance();
    
    // 猫耳ボイスの設定
    uttr.text = text;
    uttr.pitch = 1.8;  // 高い声
    uttr.rate = 1.1;   // 少し速め
    
    window.speechSynthesis.speak(uttr);
}