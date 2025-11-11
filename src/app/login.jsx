'use client'; 

import { useState, useEffect } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from './firebaseConfig'; 

export default function PhoneSignIn() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [error, setError] = useState(null);
  const [isCodeSent, setIsCodeSent] = useState(false);

  
  useEffect(() => {
    
    if (!window.recaptchaVerifier) {
      
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
         
          console.log("reCAPTCHA solved");
        },
        'expired-callback': () => {
         
          console.log("reCAPTCHA expired");
        }
      });
    }
  }, []); 
  const handleSendCode = async (e) => {
    e.preventDefault();
    setError(null);
    setIsCodeSent(false);

    try {
      const verifier = window.recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, phoneNumber, verifier);
      
     
      setConfirmationResult(result);
      setIsCodeSent(true);
      console.log("Verification code sent to", phoneNumber);

    } catch (err) {
      setError(err.message);
      console.error("Error sending code:", err);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError(null);

    if (!confirmationResult) {
      setError("Please send the code first.");
      return;
    }

    try {
      const userCredential = await confirmationResult.confirm(verificationCode);
      
      const user = userCredential.user;
      console.log("User signed in:", user);
      alert(`Success! Signed in as ${user.phoneNumber}`);
      
      
      setPhoneNumber('');
      setVerificationCode('');
      setConfirmationResult(null);
      setIsCodeSent(false);

    } catch (err) {
      setError(err.message);
      console.error("Error verifying code:", err);
    }
  };

  return (
    <div>
      <h2>Firebase Phone Authentication</h2>

      
      <div id="recaptcha-container"></div>

      {!isCodeSent ? (
        <form onSubmit={handleSendCode}>
          <label>
            Phone Number:
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+1 650-555-1234"
              required
            />
          </label>
          <button type="submit">Send Verification Code</button>
        </form>
      ) : (
        <form onSubmit={handleVerifyCode}>
          <label>
            Verification Code:
            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              required
            />
          </label>
          <button type="submit">Verify Code</button>
        </form>
      )}

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}