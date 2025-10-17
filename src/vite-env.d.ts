/* eslint-disable */
/// <reference types="vite/client" />

/// <reference types="vite-plugin-svgr/client" />

interface AdShowPromiseResult {
  done: boolean; // true if user watch till the end, otherwise false
  description: string; // event description
  state: 'load' | 'render' | 'playing' | 'destroy'; // banner state
  error: boolean; // true if event was emitted due to error, otherwise false
}

interface AdController {
  show: () => Promise<AdShowPromiseResult>;
}

interface NtvkShowPromiseResult {
  status?: string;
}

interface NtvkController {
  show: () => Promise<NtvkShowPromiseResult>;
  addEventListener: (event: NtvkControllerEvents, fn: () => void) => void;
  removeEventListener: (event: NtvkControllerEvents, fn: () => void) => void;
}

type NtvkControllerEvents =
  | 'AD_STARTED'
  | 'AD_COMPLETE'
  | 'AD_SKIP'
  | 'AD_PASS'
  | 'AD_ERROR'
  | 'AD_REMOVE';

interface Window {
  Adsgram: {
    init: (obj: {blockId: string; debug?: boolean}) => AdController;
  };
  TMAds: {
    init: (obj: {
      app_key: string;
      init_data: string;
      init_data_unsafe: any;
      debug_mode?: boolean;
    }) => void;
    show: (position: 'top' | 'bottom') => void;
    showRewardedAd: () => Promise<any>;
    checkRewardedAd: () => Promise<any>;
    checkInterstitialAd: () => Promise<any>;
    showInterstitialAd: () => Promise<any>;
    addCallback: (name: 'onRewardedAdLoadSuccess' | 'onRewardedAdLoadFail', fn: () => void) => void;
    hide: () => void;
  };
  NtvkApi: {
    getPlacementController: (obj: {placementId: string}) => NtvkController;
  };
}

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_BOT_URL?: string;
  readonly VITE_MODE_LOCAL?: string;
  readonly VITE_MODE_LOCAL_MY?: string;
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.svg' {
  import * as React from 'react';

  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement> & {title?: string}>;

  export default ReactComponent;
}
