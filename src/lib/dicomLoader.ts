"use client";

import * as cornerstone from 'cornerstone-core';
import * as dicomParser from 'dicom-parser';
import * as cornerstoneWADOImageLoader from 'cornerstone-wado-image-loader';

let initialized = false;

export const initCornerstone = () => {
    if (initialized || typeof window === 'undefined') return;

    // Configuration de Cornerstone WADO Image Loader
    cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
    cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

    const config = {
        webWorkerPath: '/cornerstoneWADOImageLoaderWebWorker.js',
        taskConfiguration: {
            decodeTask: {
                loadCodecsOnStartup: true,
                initializeCodecsOnStartup: true,
            }
        }
    };

    // Note: Pour une version simple, on peut se passer des webworkers complexes en local
    // si on charge des fichiers uniques. Pour une prod, il faudrait copier les fichiers de codecs dans /public.

    initialized = true;
    console.log("🚀 Cornerstone & DICOM Loader Initialized");
};

export { cornerstone };
