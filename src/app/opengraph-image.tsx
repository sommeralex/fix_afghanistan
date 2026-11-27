import { ImageResponse } from 'next/og';

export const alt = 'Afghanistan & die Nachbarn — Warum der Marshallplan-Effekt scheiterte';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          backgroundColor: '#0B0E14',
          color: '#F4F1EA',
          padding: '54px 64px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: '#EF4444',
              marginRight: 14,
            }}
          />
          <span
            style={{
              fontSize: 20,
              letterSpacing: 3,
              color: '#94A3B8',
              fontWeight: 600,
            }}
          >
            GEOPOLITIK-DOSSIER · AFGHANISTAN 2021–2026
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.12,
              marginBottom: 20,
            }}
          >
            Afghanistan &amp; die Nachbarn: Warum der Marshallplan-Effekt scheiterte
          </span>
          <span
            style={{
              fontSize: 24,
              color: '#CBD5E1',
              lineHeight: 1.4,
            }}
          >
            Wie Rohstoffe, Handelskorridore und Terrorabwehr die westliche Isolation
            wegen Gender-Apartheid unterlaufen.
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #232B3A',
            paddingTop: 24,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 36, fontWeight: 700, color: '#F59E0B' }}>~48 %</span>
            <span style={{ fontSize: 18, color: '#94A3B8' }}>Importe über Zentralasien</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 36, fontWeight: 700, color: '#EF4444' }}>~46 %</span>
            <span style={{ fontSize: 18, color: '#94A3B8' }}>Importe über den Iran</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 36, fontWeight: 700, color: '#34D399' }}>0 von 8</span>
            <span style={{ fontSize: 18, color: '#94A3B8' }}>im Marshallplan-Quadranten</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
