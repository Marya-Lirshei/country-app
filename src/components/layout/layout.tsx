import { useEffect, useState, useCallback, PropsWithChildren } from 'react';
import { useRouter } from 'next/router';
import { useLanguage } from '@/context/LanguageContext';
import Header from '@/components/header';
import AuthModal from '@/components/auth-modal';
import LoginSuccessView from '@/components/login-success-view/login-success-view';
import { validateEmail } from '@/lib/utils';
import { getTranslation } from '@/lib/i18n';

const Layout = ({ children }: PropsWithChildren) => {
  const { pathname, push } = useRouter();
  const { language } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState<string | null>(null);

  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setEmail(value);

      if (value && !validateEmail(value)) {
        setEmailError(getTranslation(language, 'invalidEmail'));
      } else {
        setEmailError('');
      }
    },
    [language]
  );

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setIsModalOpen(false);
    setIsClosing(false);
    setEmail('');
    setEmailError('');
  }, []);

  const handleContinue = useCallback(() => {
    if (email && !emailError) {
      localStorage.setItem('user', email);
      setLoggedInEmail(email);
      setShowLoginSuccess(true);
      setIsLoggedIn(true);
      handleClose();
    }
  }, [email, emailError, handleClose]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setShowLoginSuccess(false);
    setLoggedInEmail(null);
    if (pathname !== '/') {
      push('/');
    }
  }, [pathname, push]);

  const handleGoHome = useCallback(() => {
    setShowLoginSuccess(false);
  }, []);

  const handleOpen = useCallback(() => {
    setIsModalOpen(true);
    setIsClosing(false);
    setEmail('');
    setEmailError('');
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setIsLoggedIn(true);
    }
  }, []);

  const showSuccessScreen = showLoginSuccess && pathname === '/' && loggedInEmail;

  return (
    <>
      <Header isLoggedIn={isLoggedIn} onLogin={handleOpen} onLogout={handleLogout} />
      <AuthModal
        email={email}
        emailError={emailError}
        isClosing={isClosing}
        isOpen={isModalOpen}
        onClose={handleClose}
        onContinue={handleContinue}
        onEmailChange={handleEmailChange}
      />
      {showSuccessScreen ? (
        <LoginSuccessView email={loggedInEmail ?? ''} onGoHome={handleGoHome} />
      ) : (
        children
      )}
    </>
  );
};

export default Layout;
