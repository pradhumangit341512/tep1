// Small print-style illustrations for the five specials before photography is added.
export function DishArt({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="#fff9e8"
      stroke="#19150f"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <ellipse cx="111" cy="117" rx="73" ry="7" fill="#19150f" />
      <g transform="rotate(-7 110 75)">
        {index === 2 ? (
          <>
            <path
              fill="#ffc83a"
              d="M28 36Q110-8 184 52L94 123 90 95Q81 110 81 91Z"
            />
            <path
              fill="#ee8b33"
              d="M24 37Q98-17 186 42Q199 58 180 62Q103 12 37 53Q18 55 24 37Z"
            />
            <g fill="#ea432b">
              <circle cx="81" cy="56" r="11" />
              <circle cx="135" cy="61" r="12" />
              <circle cx="104" cy="87" r="9" />
            </g>
            <path d="M105 49l7 5m-9 10 6 6m18 11 6-3" />
          </>
        ) : index === 3 ? (
          <>
            <path
              fill="#fdab3d"
              d="M48 73 148 25Q174 10 193 44T178 86L72 115Q38 117 48 73Z"
            />
            <ellipse
              cx="170"
              cy="55"
              rx="26"
              ry="34"
              transform="rotate(-24 170 55)"
            />
            <path
              fill="#73ac64"
              d="M160 62q-23-34 7-29 7-21 17 2 28-9 14 19 20 18-17 19Z"
            />
            <path fill="#e84432" d="M164 61q19-21 26 6l-12 11Z" />
            <path d="M32 78 103 39 130 105 53 122Z" />
            <path
              stroke="#d33b26"
              strokeWidth="8"
              d="M84 54l20 52M69 64l16 41"
            />
          </>
        ) : (
          <>
            {index !== 1 && (
              <>
                <ellipse cx="110" cy="91" rx="89" ry="29" />
                <ellipse cx="110" cy="88" rx="75" ry="20" />
              </>
            )}
            {index === 1 ? (
              <>
                <path
                  fill="#ffb231"
                  d="M39 75q-8-22 12-23-2-18 22-12 0-12 17-9 13-22 29-4 24-12 29 8 23-5 20 15 18-1 14 25Z"
                />
                <path
                  fill="#e74229"
                  d="M26 66Q100 82 192 66Q177 119 111 119T26 66Z"
                />
                <path d="M44 84Q110 98 176 84" stroke="#fff9e8" fill="none" />
              </>
            ) : (
              <>
                {index === 4 && (
                  <path
                    fill="#ea432b"
                    d="M40 71Q91 105 175 67L164 95Q85 114 40 90Z"
                  />
                )}
                <path
                  fill="#ffb534"
                  d="M37 75Q59 9 150 37 183 42 185 74Q90 111 37 75Z"
                />
                <path fill="#ffe469" d="M37 75Q101 32 185 74Q87 110 37 75Z" />
              </>
            )}
            <path
              stroke="#23824d"
              strokeWidth="7"
              d="M71 53l6 3m34-14-5 7m41 4-5 4"
            />
            <path
              stroke="#e43c21"
              strokeWidth="7"
              d="M91 55l-4-3m36-2 5 3m-30 9 3 1"
            />
          </>
        )}
      </g>
      <path d="M17 22v16m-8-8h16m175 63v16m-8-8h16" />
    </svg>
  );
}
