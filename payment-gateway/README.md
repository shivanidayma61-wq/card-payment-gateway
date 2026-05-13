# Payment Gateway UI

A fully functional payment gateway interface built with Next.js (App Router), TypeScript, Tailwind CSS, and Zustand. Simulates a real-world payment flow including form validation, card detection, retry logic, and transaction history.

## Features

- Real-time form validation with per-field error messages
- Card number auto-formatting with spaces every 4 digits
- Card type detection (Visa, Mastercard, Amex) with visual badge
- Live card preview that updates as user types
- Full payment lifecycle: Idle → Processing → Success/Failed/Timeout
- Mock gateway at `/api/pay` with randomized outcomes
- Frontend timeout handling via AbortController (6s cutoff)
- Retry logic (max 3 attempts per transaction) with attempt counter
- Idempotent transactions using `crypto.randomUUID()`
- Persistent transaction history via localStorage
- Responsive design (mobile 375px to desktop 1280px+)
- Accessible: aria-describedby, focus management, role attributes

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict, no `any`)
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **No third-party payment SDKs**

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/pay/route.ts      # Mock payment gateway endpoint
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page (payment flow orchestrator)
├── components/
│   ├── CardInput.tsx         # Reusable form input with validation
│   ├── CardPreview.tsx       # Live card visualization
│   ├── CurrencySelector.tsx  # INR/USD toggle
│   ├── PaymentForm.tsx       # Payment form container
│   ├── StatusScreen.tsx      # Processing/Success/Failed screens
│   ├── TransactionDetail.tsx # Transaction detail modal
│   └── TransactionHistory.tsx# Transaction list
├── hooks/
│   └── usePaymentForm.ts    # Form state, validation, formatting
├── store/
│   └── payment.ts           # Zustand store (payment state + history)
├── types/
│   └── index.ts             # All TypeScript interfaces and types
└── utils/
    ├── api.ts               # Payment API call with AbortController
    ├── card.ts              # Card detection, formatting, masking
    ├── format.ts            # Currency and date formatting
    └── validation.ts        # All validation logic + Luhn check
```

## Design Decisions

**Zustand over Redux Toolkit**: Chose Zustand for its minimal boilerplate, built-in TypeScript support, and simpler patterns for a focused application like this. It avoids the ceremony of actions/reducers/slices while still providing a centralized store.

**AbortController for timeouts**: The frontend enforces a 6-second timeout independently of the server. The mock API deliberately delays some responses by 8 seconds to simulate real gateway timeouts.

**Idempotency**: A UUID is generated before the first payment attempt and reused across retries. The same transaction ID is sent in every request, ensuring the server (and history) can identify duplicate submissions.

**Luhn validation**: Card numbers are validated using the Luhn algorithm to catch obvious typos without needing a real gateway.

## Test Cards

- **Visa**: 4242 4242 4242 4242
- **Mastercard**: 5425 2334 3010 9903
- **Amex**: 3714 496353 98431

Use any future expiry date (e.g., 12/28), any valid CVV (3 digits, 4 for Amex), and any amount > 0.

## Assumptions

- This is a simulation — no real payments are processed
- The gateway randomizes outcomes server-side (60% success, 25% failure, 15% timeout)
- Transaction history is stored in localStorage (cleared on browser data wipe)
- Only Visa, Mastercard, and Amex are supported for card type detection

## Given More Time

- Add unit tests with Jest/Vitest for validation utilities and store logic
- Add E2E tests with Playwright for the full payment flow
- Implement receipt download/print functionality
- Add dark mode support
- Add animations/transitions between payment states (Framer Motion)
- Add a transaction search/filter feature
- Implement proper loading skeletons
- Add rate limiting awareness on the frontend
