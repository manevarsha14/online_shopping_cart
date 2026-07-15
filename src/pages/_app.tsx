import type { AppProps } from "next/app"; // AppProps is a TypeScript type provided by Next.js.
import { Provider } from "react-redux";
import { store, persistor } from "@/redux/createStore";
import Header from "@/shared/Header";
import Footer from '@/shared/Footer';
import { PersistGate } from "redux-persist/integration/react";
import { Security } from "@okta/okta-react";
import { oktaAuth } from "@/config/oktaConfig";
import { useRouter } from "next/router";
import AuthSync from '@/components/AuthSync';
import '../styles/styles.scss';

export default function App({
  Component,
  pageProps,
}: AppProps) {
  const router = useRouter();

  const restoreOriginalUri = async (
    _oktaAuth: any,
    originalUri: string
  ) => {
    router.replace(
      originalUri || "/"
    );
  };

  return (
    <Security
      oktaAuth={oktaAuth}
      restoreOriginalUri={restoreOriginalUri}
    >
      <Provider store={store}>
        <PersistGate
          loading={null}
          persistor={persistor}
        >
          <AuthSync />
          <Header />
            <Component {...pageProps} />
          <Footer />
        </PersistGate>
      </Provider>
    </Security>
  );
}

