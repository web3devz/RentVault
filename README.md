# RentVault - Secure Rental Records

A modern web application for creating permanent, verifiable records of rental events. Built with Next.js, TypeScript, and blockchain technology for immutable documentation.

## 🎯 Features

- **Secure Event Recording** - Document rental lifecycle events
- **Immutable Records** - Events cannot be altered once recorded  
- **Role-Based Portals** - Separate workflows for landlords and tenants
- **Sample Data Templates** - Quick-start with pre-filled examples
- **Instant Verification** - Generate and validate proof instantly
- **Mobile Responsive** - Works seamlessly on all devices

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Configure environment
NEXT_PUBLIC_NUMBERS_API_BASE=https://api.numbersprotocol.io/api/v3
CAPTURE_TOKEN=your_token_here

# Start development server
npm run dev
```

Visit: **http://localhost:3000/rent**

## 📋 Supported Events

| Event | Description | Used By |
|-------|-------------|---------|
| **BookingCreated** | Initial rental agreement | Landlord |
| **CheckInConfirmed** | Tenant arrival & key handover | Both |
| **InspectionLogged** | Property condition check | Landlord |
| **CheckOutConfirmed** | Tenant departure & key return | Both |

## 👥 User Roles

### 🏢 Landlord Portal
- Create and manage rental properties
- Log inspections and maintenance
- Track tenant events
- Generate verification records

### 👤 Tenant Portal  
- Document move-in/move-out
- Report maintenance issues
- Maintain personal rental history
- Create protection records

## 🏗️ Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Storage**: Blockchain-based immutable records
- **Build**: Turbopack (fast compilation)

## 📁 Project Structure

```
src/
├── app/
│   ├── rent/                    # Main application
│   │   ├── page.tsx             # Landing page
│   │   └── dashboard/
│   │       └── page.tsx         # Dashboard & forms
│   └── api/
│       └── booking/
│           ├── event/           # Submit events
│           └── timeline/        # Retrieve events
├── lib/
│   ├── numbers.ts               # Blockchain client
│   ├── constants.ts             # App configuration
│   └── types.ts                 # TypeScript types
└── public/                      # Static assets
```

## 🔐 Configuration

### Environment Variables

Create `.env.local`:

```env
# Blockchain Configuration
NEXT_PUBLIC_NUMBERS_API_BASE=https://api.numbersprotocol.io/api/v3
CAPTURE_TOKEN=your_capture_api_token

# Explorer Configuration  
NEXT_PUBLIC_EXPLORER_BASE=https://verify.numbersprotocol.io
```

### Get Your CAPTURE_TOKEN

1. Visit [captureapp.xyz](https://captureapp.xyz)
2. Sign up or log in
3. Navigate to Settings → API Keys
4. Generate a new Capture Token
5. Add to `.env.local`

## 💻 Development

### Run Development Server
```bash
npm run dev
# Server runs on http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

### Run Linter
```bash
npm run lint
```

## 🧪 Testing

### Manual Testing Steps

1. **Access Dashboard**
   - Go to http://localhost:3000/rent/dashboard
   - Select role (Landlord/Tenant)

2. **Create Event**
   - Choose event type from dropdown
   - Click "Load Sample Data" to auto-fill
   - Review the pre-populated JSON metadata
   - Click "Submit"

3. **View Timeline**
   - Enter booking ID
   - Click "Load Timeline"
   - See all recorded events

4. **Verify Record**
   - Copy the NID from timeline
   - Visit blockchain explorer
   - Confirm immutable record

## 🎨 UI Features

- **Dark Modern Theme** - Easy on the eyes with gradient accents
- **Responsive Design** - Optimized for mobile, tablet, desktop
- **Real-time Validation** - Immediate form feedback
- **Success/Error Messages** - Clear operation status
- **Timeline Visualization** - Event history at a glance
- **One-Click Data Loading** - Sample templates ready to go

## 📖 Pages

### Landing Page (`/rent`)
- Product overview
- Key features explanation
- How it works section
- Use cases for both roles
- Call-to-action buttons

### Dashboard (`/rent/dashboard`)
- Role selector
- Event creation form
- Sample data loader
- Timeline viewer
- Event details display

## � API Endpoints

### Create Event
```
POST /api/booking/event
```

### Fetch Timeline
```
GET /api/booking/timeline?bookingId=xyz
```

### Create Booking
```
POST /api/booking/create
```

## 🎯 Sample Data

The app includes sample data templates for both roles:

**Landlord**: Property details, tenant info, rental terms, inspection findings  
**Tenant**: Move-in confirmation, condition reports, move-out details

Pre-filled templates eliminate manual data entry for testing.

## 📱 Responsive Features

- Mobile-first design
- Touch-friendly forms
- Optimized spacing for small screens
- Large tap targets for buttons
- Readable typography on all devices

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Self-Hosted
```bash
npm run build
npm start
```

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

## 🤝 Contributing

Contributions welcome! Please feel free to submit pull requests or open issues.

## 📄 License

MIT License - feel free to use in personal or commercial projects.

---

**RentVault** - Secure your rental records with permanent, verifiable documentation.

*Built with modern web technologies for reliability and security.*

### 5. Create Your First Timeline

1. Click "Create New Timeline"
2. Add an event (e.g., "BookingCreated")
3. Wait for blockchain confirmation (~30 seconds)
4. See real transaction hash and Nid
5. Click explorer link to verify on-chain

**See [REAL_API_SETUP.md](./REAL_API_SETUP.md) for detailed setup including wallet funding and troubleshooting.**

## 📋 Project Structure

```
app/
  ├── page.tsx                    # Home: Create timelines, demo links
  ├── [nid]/page.tsx              # Timeline viewer & event form
  ├── api/
  │   └── booking/
  │       ├── create/route.ts     # POST /api/booking/create (temp Nid)
  │       ├── event/route.ts      # POST /api/booking/event (real Numbers API)
  │       └── timeline/route.ts   # GET /api/booking/timeline (real Numbers API)
  └── demo/
      ├── property/page.tsx       # Property rental demo
      └── gpu/page.tsx            # GPU job demo

lib/
  ├── numbers.ts                  # Numbers Protocol Capture API client
  ├── types.ts                    # TypeScript interfaces
  └── constants.ts                # API endpoints & Capture config
```

## 🔌 Real API Endpoints

### Real Numbers Protocol APIs Used

**Commit API** (Write):
```
POST https://us-central1-numbers-protocol-api.cloudfunctions.net/nit-commit-to-jade
Authorization: token YOUR_CAPTURE_TOKEN
Cost: 0.1 NUM + ~0.004 NUM gas per call
```

**Read Commits API** (Read):
```
GET https://e23hi68y55.execute-api.us-east-1.amazonaws.com/default/get-commits-storage-backend-jade-near
Authorization: token YOUR_CAPTURE_TOKEN
Cost: Free
```

### MVP API Endpoints

#### Create Timeline
```bash
POST /api/booking/create

Response:
{
  "nid": "temp-1729097600-abc123",
  "message": "Temporary asset ID created. Actual Nid will be assigned on first commit.",
  "status": "ready-for-first-commit"
}
```

#### Commit Event
```bash
POST /api/booking/event

Body:
{
  "nid": null,                          # null for first commit (asset creation)
  "actionName": "BookingCreated",
  "recordType": "rental-booking",
  "bookingId": "BOOK-2025-001",
  "sequence": 1,
  "metadata": { "guestName": "Alice" }
}

Response (Real Numbers Protocol):
{
  "txHash": "0xabc123...",              # Real blockchain transaction hash
  "nid": "REAL_NID_HERE",               # Real asset Nid (created on first commit)
  "assetTreeCid": "asset_tree_nid...",
  "success": true,
  "message": "Commit successful",
  "explorer": "https://explorer.numbersprotocol.io/tx/..."
}
```

#### Read Timeline
```bash
GET /api/booking/timeline?nid=YOUR_NID

Response:
{
  "nid": "YOUR_NID",
  "count": 4,
  "commits": [
    {
      "transaction": "0xabc123...",     # Real blockchain tx hash
      "assetTreeCid": "cid...",
      "author": "wallet_address",
      "committer": "committer_wallet",
      "timestamp": 1729097600,
      "actionName": "BookingCreated",
      "payload": {
        "recordType": "rental-booking",
        "bookingId": "BOOK-2025-001",
        "sequence": 1,
        "actionName": "BookingCreated",
        "metadata": { ... }
      }
    },
    ...
  ]
}
```

## 📊 Event Types

### Property Rental
- `BookingCreated`
- `CheckInConfirmed`
- `InspectionLogged`
- `CheckOutConfirmed`
- `CaseClosed`

### GPU Jobs
- `JobSubmitted`
- `JobCompleted`

## 🎯 Workflow

1. **Home Page** (`/`)
   - Create a new timeline (temporary Nid)
   - View demo timelines
   
2. **Timeline UI** (`/[nid]`)
   - See all commits sorted by timestamp
   - Add new events via form
   - Real transaction hashes with explorer links
   - View metadata & on-chain verification

3. **Demo Pages** (`/demo/property`, `/demo/gpu`)
   - Pre-populated timelines with sample events
   - Shows real commit structure with blockchain data

## 📝 First Commit Flow (Asset Creation)

Numbers Protocol creates assets on first commit:

1. User clicks "Create New Timeline" → Get temp Nid
2. Submit first event with `nid: null`
3. API sends to Numbers Protocol with empty `assetCid`
4. Numbers Protocol creates new asset and returns real Nid
5. UI updates with real Nid in URL
6. Subsequent commits use real Nid
7. All commits verifiable on blockchain explorer

## 🔐 Idempotency & Ordering

Each event is assigned:
- **Sequence**: Sequential number (1, 2, 3, ...)
- **Idempotency Key**: `SHA256(recordId + actionName + sequence)`
- **Asset SHA256**: Auto-calculated hash of event content

This ensures:
- ✅ No duplicate commits
- ✅ Chronological ordering
- ✅ Content integrity verification
- ✅ Immutable receipt history on blockchain

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5+
- **UI**: Tailwind CSS 4
- **HTTP Client**: Axios
- **Auth**: Numbers Protocol Capture Token
- **Chain**: Numbers Protocol (Jade Mainnet on Avalanche Subnet)
- **Standard**: ERC-7053
- **Deployment**: Vercel-ready

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `CAPTURE_TOKEN` | Numbers Protocol Capture Token | `npt_...` |

**Get your token at**: https://captureapp.xyz/ → Settings → API

## 💰 Cost

- **Per Commit**: 0.1 NUM (API fee) + ~0.004 NUM (gas) ≈ 0.104 NUM total
- **Fund your wallet**: Use NUM tokens or bridge from other chains
- **Cost tracker**: Monitor in Capture app wallet

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel env add CAPTURE_TOKEN
vercel
```

### Docker
```bash
docker build -t receipt-timeline .
docker run -p 3000:3000 -e CAPTURE_TOKEN=... receipt-timeline
```

## 📚 Documentation

- **Setup & Troubleshooting**: [REAL_API_SETUP.md](./REAL_API_SETUP.md)
- **Architecture**: [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Code Reference**: [CODE_REFERENCE.md](./CODE_REFERENCE.md)
- **ERC-7053 Spec**: https://eips.ethereum.org/EIPS/eip-7053
- **Numbers Protocol Docs**: https://docs.numbersprotocol.io
- **Capture App**: https://captureapp.xyz/
- **Explorer**: https://explorer.numbersprotocol.io

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] CAPTURE_TOKEN is set in `.env.local`
- [ ] Dev server runs: `npm run dev`
- [ ] Home page loads at `http://localhost:3000`
- [ ] Can create new timeline
- [ ] Can submit first event
- [ ] Transaction hash appears (30 sec wait)
- [ ] Nid changes from temp to real in URL
- [ ] Can click explorer link
- [ ] Can add more events
- [ ] Timeline persists after refresh
- [ ] Build succeeds: `npm run build`

## 🐛 Troubleshooting

**See [REAL_API_SETUP.md](./REAL_API_SETUP.md) for detailed troubleshooting.**

Common issues:
- **CAPTURE_TOKEN not set**: Check `.env.local` and restart dev server
- **Insufficient NUM**: Fund your wallet in Capture app
- **Transaction timeout**: Wait 30-60 seconds for blockchain confirmation
- **API errors**: Check browser console → Network tab for detailed response

## 📄 License

MIT

---

**Ready to commit? See [REAL_API_SETUP.md](./REAL_API_SETUP.md) for complete setup guide.**
