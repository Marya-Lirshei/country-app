import { useLanguage } from '@/context/LanguageContext';
import { getTranslation } from '@/lib/i18n';
import { SuccessWrapper, SuccessMessage, SuccessEmail } from './theme';

type TLoginSuccessViewProps = {
  email: string;
};

const LoginSuccessView = ({ email }: TLoginSuccessViewProps) => {
  const { language } = useLanguage();

  return (
    <SuccessWrapper>
      <SuccessMessage>{getTranslation(language, 'loginSuccessMessage')}</SuccessMessage>
      <SuccessEmail>{email}</SuccessEmail>
    </SuccessWrapper>
  );
};

export default LoginSuccessView;
