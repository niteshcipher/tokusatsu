import { useState } from 'react';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from "expo-speech-recognition";

export function useVoice() {
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);

  // -- Event Listeners --

  // Fired when the speech recognition starts
  useSpeechRecognitionEvent("start", () => {
    setListening(true);
  });

  // Fired when the speech recognition ends
  useSpeechRecognitionEvent("end", () => {
    setListening(false);
  });

  // Fired when results are received
  useSpeechRecognitionEvent("result", (event) => {
    // results is an array, we take the transcript from the first result
    const transcript = event.results[0]?.transcript ?? '';
    setText(transcript);
  });

  // Fired if an error occurs
  useSpeechRecognitionEvent("error", (event) => {
    console.error("Speech recognition error:", event.error, event.message);
    setListening(false);
  });

  // -- Actions --

  const start = async () => {
    try {
      // 1. Request permissions (Standard Expo way)
      const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (!result.granted) {
        console.warn("Microphone permission not granted");
        return;
      }

      // 2. Clear previous text and start listening
      setText('');
      ExpoSpeechRecognitionModule.start({
        lang: "en-IN", // Changed back to your preferred locale
        interimResults: true,
        continuous: false,
      });
    } catch (e) {
      console.error("Voice start failed:", e);
    }
  };

  const stop = async () => {
    try {
      ExpoSpeechRecognitionModule.stop();
    } catch (e) {
      console.error("Voice stop failed:", e);
    }
  };

  return { text, start, stop, listening };
}