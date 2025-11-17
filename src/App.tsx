import { useState } from 'react';
import { SignIn } from './components/SignIn';
import { ForgotPasswordEmail } from './components/ForgotPasswordEmail';
import { ResetLinkSent } from './components/ResetLinkSent';
import { PasswordReset } from './components/PasswordReset';
import { SignUpEmail } from './components/SignUpEmail';
import { VerificationSent } from './components/VerificationSent';
import { CreatePassword } from './components/CreatePassword';
import { LoadingScreen } from './components/LoadingScreen';
import { Dashboard } from './components/Dashboard';

export type Screen = 
  | 'signin' 
  | 'forgot-email' 
  | 'forgot-otp' 
  | 'forgot-reset' 
  | 'signup-email' 
  | 'signup-otp' 
  | 'signup-password'
  | 'loading'
  | 'dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('signin');
  const [email, setEmail] = useState('');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'signin':
        return (
          <SignIn 
            onForgotPassword={() => setCurrentScreen('forgot-email')}
            onCreateAccount={() => setCurrentScreen('signup-email')}
            onSignIn={(userEmail) => {
              setEmail(userEmail);
              setCurrentScreen('loading');
              setTimeout(() => setCurrentScreen('dashboard'), 2000);
            }}
          />
        );
      case 'forgot-email':
        return (
          <ForgotPasswordEmail 
            onBack={() => setCurrentScreen('signin')}
            onNext={(userEmail) => {
              setEmail(userEmail);
              setCurrentScreen('forgot-otp');
            }}
          />
        );
      case 'forgot-otp':
        return (
          <ResetLinkSent 
            onBack={() => setCurrentScreen('forgot-email')}
            onNext={() => setCurrentScreen('forgot-reset')}
          />
        );
      case 'forgot-reset':
        return (
          <PasswordReset 
            onBack={() => setCurrentScreen('forgot-otp')}
            onNext={() => {
              setCurrentScreen('loading');
              setTimeout(() => setCurrentScreen('dashboard'), 2000);
            }}
          />
        );
      case 'signup-email':
        return (
          <SignUpEmail 
            onBack={() => setCurrentScreen('signin')}
            onNext={(userEmail) => {
              setEmail(userEmail);
              setCurrentScreen('signup-otp');
            }}
          />
        );
      case 'signup-otp':
        return (
          <VerificationSent 
            onBack={() => setCurrentScreen('signup-email')}
            onNext={() => setCurrentScreen('signup-password')}
          />
        );
      case 'signup-password':
        return (
          <CreatePassword 
            email={email}
            onBack={() => setCurrentScreen('signup-otp')}
            onSignUp={(userEmail) => {
              setEmail(userEmail);
              setCurrentScreen('loading');
              setTimeout(() => setCurrentScreen('dashboard'), 2000);
            }}
          />
        );
      case 'loading':
        return <LoadingScreen />;
      case 'dashboard':
        return <Dashboard email={email} onSignOut={() => setCurrentScreen('signin')} />;
      default:
        return <SignIn onForgotPassword={() => {}} onCreateAccount={() => {}} onSignIn={() => {}} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        {renderScreen()}
    </div>
  );
}