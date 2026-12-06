import React from 'react';
import { pixelBasedPreset, Tailwind } from 'react-email';

interface ITailwindConfigProps {
  children: React.ReactNode
}

export default function TailwindConfig({ children }: ITailwindConfigProps) {
  return (
    <Tailwind
      config={{
        // Many email clients don't support `rem`, so sizes are emitted in px.
        presets: [pixelBasedPreset],
        theme: {
          extend: {
            colors: {
              foodiary: {
                green: '#64A30D',
                'green-dark': '#4D7C0F',
                'green-light': '#F7FEE7',
                'green-border': '#D9F99D',
                text: '#18181B',
                muted: '#52525B',
                subtle: '#71717A',
                border: '#E4E4E7',
                background: '#F4F4F5',
              },
            },
            fontFamily: {
              sans: [
                '-apple-system',
                'BlinkMacSystemFont',
                '"Segoe UI"',
                'Roboto',
                'Helvetica',
                'Arial',
                'sans-serif',
              ],
              mono: [
                '"SF Mono"',
                'Menlo',
                'Consolas',
                '"Roboto Mono"',
                '"Courier New"',
                'monospace',
              ],
            },
          },
        },
      }}
    >
      {children}
    </Tailwind>
  );
}
