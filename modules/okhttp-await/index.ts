import { requireNativeModule } from 'expo';

export default requireNativeModule<{ awaitCancelledCall(): void }>('OkHttpAwait');
