import { AuthGuard } from "@/core/auth";
import { HomeView } from "@/modules/home/views/screens/home.screen";

export default function HomeRoute() {
  return (
    <AuthGuard>
      <HomeView />
    </AuthGuard>
  );
}
