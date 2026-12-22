import Activity from 'lucide-react/icons/activity'
import Briefcase from 'lucide-react/icons/briefcase'
import Calendar from 'lucide-react/icons/calendar'
import ClipboardList from 'lucide-react/icons/clipboard-list'
import Clock from 'lucide-react/icons/clock'
import CreditCard from 'lucide-react/icons/credit-card'
import Dumbbell from 'lucide-react/icons/dumbbell'
import Flower2 from 'lucide-react/icons/flower-2'
import Folder from 'lucide-react/icons/folder'
import Handshake from 'lucide-react/icons/handshake'
import HeartPulse from 'lucide-react/icons/heart-pulse'
import Key from 'lucide-react/icons/key'
import Lock from 'lucide-react/icons/lock'
import MapPin from 'lucide-react/icons/map-pin'
import RefreshCw from 'lucide-react/icons/refresh-cw'
import Ruler from 'lucide-react/icons/ruler'
import Shield from 'lucide-react/icons/shield'
import TrendingUp from 'lucide-react/icons/trending-up'
import User from 'lucide-react/icons/user'
import UserPlus from 'lucide-react/icons/user-plus'
import Users from 'lucide-react/icons/users'
import Wallet from 'lucide-react/icons/wallet'

const icons = {
  activity: Activity,
  briefcase: Briefcase,
  calendar: Calendar,
  card: CreditCard,
  clipboard: ClipboardList,
  clock: Clock,
  dumbbell: Dumbbell,
  flower: Flower2,
  folder: Folder,
  handshake: Handshake,
  heart: HeartPulse,
  key: Key,
  lock: Lock,
  pin: MapPin,
  refresh: RefreshCw,
  ruler: Ruler,
  shield: Shield,
  trending: TrendingUp,
  user: User,
  userPlus: UserPlus,
  users: Users,
  wallet: Wallet,
}

export default function Icon({ name, size = 22, ...props }) {
  const Glyph = icons[name]

  if (!Glyph) {
    return null
  }

  return <Glyph aria-hidden="true" size={size} strokeWidth={1.75} {...props} />
}
