import { AuthScreen } from "@/shared/ui/auth";
import { OtpPrompt } from "@/shared/ui/dialog";
import { LoadingScreen } from "@/shared/ui/loading-screen";

import { useRegisterViewModel } from "../../viewmodels/register.viewmodel";
import { SignUpSheet } from "../components/signup-sheet";
import { StorefrontIllustration } from "../components/storefront-illustration";

export function RegisterView() {
  const vm = useRegisterViewModel();
  const { content } = vm;

  return (
    <AuthScreen
      illustration={<StorefrontIllustration />}
      title={content.title}
      description={content.description}
      labels={content}
      onGoogle={() => vm.openSheet("google")}
      onApple={() => vm.openSheet("apple")}
      onEmail={() => vm.openSheet("email")}
      switchPrompt={content.haveAccount}
      switchLabel={content.login}
      onSwitch={vm.goToLogin}
    >
      <SignUpSheet
        isOpen={vm.isSheetOpen}
        onOpenChange={vm.setSheetOpen}
        method={vm.method}
        content={content.sheet}
        name={vm.name}
        onNameChange={vm.setName}
        email={vm.email}
        onEmailChange={vm.setEmail}
        birthDate={vm.birthDate}
        onBirthDateChange={vm.setBirthDate}
        birthDateError={vm.birthDateError}
        acceptedTerms={vm.acceptedTerms}
        onAcceptedTermsChange={vm.setAcceptedTerms}
        canSubmit={vm.canSubmit}
        onSubmit={vm.submit}
      />

      <OtpPrompt
        visible={vm.isOtpOpen}
        onVisibleChange={vm.setOtpOpen}
        title={content.verifyEmail.title}
        message={content.verifyEmail.message(vm.email.trim())}
        loading={vm.isVerifying}
        error={vm.otpError}
        onVerify={vm.verifyEmailCode}
        onResend={vm.resendEmailCode}
        resendLabel={content.verifyEmail.resend}
      />

      {vm.isBusy ? <LoadingScreen overlay label={vm.busyLabel} /> : null}
    </AuthScreen>
  );
}
