import axios from 'axios';

const PINATA_GATEWAY = 'https://gateway.pinata.cloud/ipfs/';

/**
 * Uploads a File to Pinata via JWT and returns the gateway URL.
 * Expects NEXT_PUBLIC_PINATA_JWT to be set in the environment.
 */
export const uploadToPinata = async (file: File): Promise<string> => {
  if (!file) {
    throw new Error('No file provided');
  }

  const pinataJwt = process.env.NEXT_PUBLIC_PINATA_JWT;
  if (!pinataJwt) {
    throw new Error('Pinata JWT is missing. Set NEXT_PUBLIC_PINATA_JWT in your env.');
  }

  const formData = new FormData();
  formData.append('file', file);

  // Optional: add metadata to keep track in Pinata UI
  const metadata = {
    name: file.name,
  };
  formData.append('pinataMetadata', JSON.stringify(metadata));

  try {
    const response = await axios.post('https://api.pinata.cloud/pinning/pinFileToIPFS', formData, {
      maxBodyLength: Infinity,
      headers: {
        Authorization: `Bearer ${pinataJwt}`,
      },
    });

    const hash = response?.data?.IpfsHash;
    if (!hash) {
      throw new Error('Pinata did not return an IpfsHash');
    }

    return `${PINATA_GATEWAY}${hash}`;
  } catch (err: any) {
    const message = err?.response?.data?.error || err?.message || 'Pinata upload failed';
    throw new Error(message);
  }
};
