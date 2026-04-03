import { StoreProvider, useStore } from './store';
import Onboarding from './screens/Onboarding';
import HealthConnect from './screens/HealthConnect';
import AppSelection from './screens/AppSelection';
import Home from './screens/Home';
import PathProgress from './screens/PathProgress';
import UnlockCelebration from './components/UnlockCelebration';
import ActiveSession from './components/ActiveSession';

function Router() {
  const { state } = useStore();

  const screens = {
    onboarding: Onboarding,
    health: HealthConnect,
    apps: AppSelection,
    home: Home,
    path: PathProgress,
  };

  const Screen = screens[state.screen] || Home;

  return (
    <div className="app-shell h-full">
      <Screen />
      <ActiveSession />
      <UnlockCelebration />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Router />
    </StoreProvider>
  );
}
