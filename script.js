let speakBtn = document.querySelector('button');
let textArea = document.querySelector('textarea');
let voiceList = document.querySelector('select');

let speech = new SpeechSynthesisUtterance();

// It will load all available voices 
function loadVoices() {
  let voices = window.speechSynthesis.getVoices();
  voiceList.innerHTML = "";
  voices.forEach(voice => {
    let option = document.createElement('option');
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceList.appendChild(option);
  })

  if (voices.length > 0) {
    speech.voice = voices[0]
  }
}

voiceList.addEventListener('change', () => {
  let selectedVoice = window.speechSynthesis.getVoices().find(voice =>
     voice.name === voiceList.value
    )
  speech.voice = selectedVoice;
})



window.speechSynthesis.onvoiceschanged = loadVoices;

// This is for speech.
speakBtn.addEventListener('click', () => {
  speech.text = textArea.value;
  window.speechSynthesis.speak(speech);
})
