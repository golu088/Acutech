//@ts-ignore
//@ts-nocheck
import { useState, useEffect } from 'react';

const useEncryption = (salt) => {
  const [keyPair, setKeyPair] = useState(null);
  const [encryptedData, setEncryptedData] = useState('');
  const [decryptedData, setDecryptedData] = useState('');

  useEffect(() => {
    debugger;
    generateKeyPair(salt);
  }, [salt]);

  const generateKeyPair = async (salt) => {


    // Generate a key pair using the derived key
    const keyPair = await window.crypto.subtle.generateKey(
      {
        name: 'RSA-OAEP',
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: 'SHA-256',

      },
      true,
      ['encrypt', 'decrypt']
    );

    const publicKey = keyPair.publicKey;

    setKeyPair(publicKey);
    window.localStorage.setItem("publicKey", JSON.stringify(publicKey))
  };

  const encryptData = async (data) => {
    debugger;
    const encrypted = await window.crypto.subtle.encrypt(
      {
        name: 'RSA-OAEP',
      },
      keyPair,
      new TextEncoder().encode(data)
    );
    const encData = btoa(String.fromCharCode(...new Uint8Array(encrypted)))
    setEncryptedData(encData);
    return encData
  };

  const decryptData = async (encryptedData) => {
    debugger;
    const decrypted = await window.crypto.subtle.decrypt(
      {
        name: 'RSA-OAEP',
      },
      keyPair,
      new Uint8Array(atob(encryptedData).split('').map((c) => c.charCodeAt(0)))
    );
    const decData = new TextDecoder().decode(decrypted);

    setDecryptedData(decData);
    return decData;
  };

  return {
    encryptData,
    decryptData,
    encryptedData,
    decryptedData,
  };
};

export default useEncryption;