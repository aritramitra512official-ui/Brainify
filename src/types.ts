/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Scene {
  sceneNumber: number;
  timestamp: string;
  visualCues: string;
  audioScript: string;
  textOverlay: string;
}

export interface ScriptConfig {
  audience: string;
  tone: string;
  duration: string;
  focusPath: string;
  keywords: string;
  customHostName: string;
}

export interface GeneratedScript {
  title: string;
  estimatedReadingTime: number;
  scenes: Scene[];
  isDemoFallback?: boolean;
  fallbackReason?: string;
}
