import { OtpDialog } from "./otp-dialog";
import type { OtpPromptProps } from "./otp-prompt.types";

export function OtpPrompt({
  visible,
  onVisibleChange,
  title,
  message,
  loading,
  error,
  onVerify,
  onResend,
  resendLabel,
  codeLength,
  format,
  placeholder,
  alternateLabel,
  onAlternate,
}: OtpPromptProps) {
  return (
    <OtpDialog
      visible={visible}
      title={title}
      message={message}
      codeLength={codeLength}
      cancelLabel="Annuler"
      verifyLabel="Vérifier"
      resendLabel={resendLabel}
      loading={loading}
      error={error}
      onCancel={() => onVisibleChange(false)}
      onVerify={onVerify}
      onResend={onResend}
      format={format}
      placeholder={placeholder}
      alternateLabel={alternateLabel}
      onAlternate={onAlternate}
    />
  );
}
