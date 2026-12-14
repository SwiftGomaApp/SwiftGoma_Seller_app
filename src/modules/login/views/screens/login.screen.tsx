import { AuthScreen } from "@/shared/ui/auth";
import { OtpPrompt } from "@/shared/ui/dialog";
import { LoadingScreen } from "@/shared/ui/loading-screen";

import { useLoginViewModel } from "../../viewmodels/login.viewmodel";
import { DashboardIllustration } from "../components/dashboard-illustration";
import { LoginSheet } from "../components/login-sheet";

export function LoginView() {
  const vm = useLoginViewModel();
  const { content } = vm;

  return (
    <AuthScreen
      illustration={<DashboardIllustration />}
      title={content.title}
      description={content.description}
      labels={content}
      onGoogle={vm.signInWithGoogle}
      onApple={vm.signInWithApple}
      onEmail={vm.openSheet}
      switchPrompt={content.noAccount}
      switchLabel={content.register}
      onSwitch={vm.goToRegister}
    >
      <LoginSheet
        isOpen={vm.isSheetOpen}
        onOpenChange={vm.setSheetOpen}
        content={content.sheet}
        mode={vm.mode}
        showModeSwitch={vm.canUsePassword}
        onToggleMode={vm.toggleMode}
        email={vm.email}
        onEmailChange={vm.setEmail}
        password={vm.password}
        onPasswordChange={vm.setPassword}
        passwordVisible={vm.passwordVisible}
        onTogglePasswordVisible={vm.togglePasswordVisible}
        onForgotPassword={vm.forgotPassword}
        canSubmit={vm.canSubmit}
        onSubmit={vm.submit}
      />

      <OtpPrompt
        visible={vm.isOtpOpen}
        onVisibleChange={vm.setOtpOpen}
        title={content.code.title}
        message={content.code.message(vm.email.trim())}
        loading={vm.isVerifying}
        error={vm.otpError}
        onVerify={vm.verifyCode}
        onResend={vm.resendCode}
        resendLabel={content.code.resend}
      />

      {vm.isBusy ? <LoadingScreen overlay label={vm.busyLabel} /> : null}
    </AuthScreen>
  );
}
