import { NativeScriptConfig } from '@nativescript/core';

export default {
  id: 'org.nativescript.task3',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none'
  }
} as NativeScriptConfig;