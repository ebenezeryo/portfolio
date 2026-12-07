import { ImageResponse } from 'next/og'
 
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 14,
          backgroundColor: '#1D4ED8',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontWeight: 'bold',
          letterSpacing: '-1px',
          borderRadius: '3px',
        }}
      >
        EO
      </div>
    ),
    {
      ...size,
    }
  )
}