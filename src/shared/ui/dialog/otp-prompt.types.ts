export type OtpPromptProps = {
  visible: boolean;
  onVisibleChange: (visible: boolean) => void;
  title: string;
  message: string;
  loading: boolean;
  error?: string | null;
  onVerify: (code: string) => void;
  onResend?: () => void;
  resendLabel?: string;
  codeLength?: number;
  format?: "digits" | "text";
  placeholder?: string;
  alternateLabel?: string;
  onAlternate?: () => void;
};
