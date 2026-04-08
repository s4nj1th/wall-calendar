import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0ea5e9', // primary color
          borderRadius: '8px',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '18px',
          fontFamily: 'sans-serif',
          border: '2px solid white',
        }}
      >
        <span style={{ marginTop: '2px' }}>W</span>
      </div>
    ),
    { ...size }
  );
}
