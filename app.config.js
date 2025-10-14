export default {
  "expo": {
    "name": "SiTransit",
    "slug": "sitransit",
    "version": "1.0.0", 
    "orientation": "portrait",
    "icon": "./assets/app-icon-ios.png",
    "splash": {
      "image": "./assets/splashscreen.png",
      "resizeMode": "contain",
      "backgroundColor": "#0A1D33"
    },
    "userInterfaceStyle": "light",
    "newArchEnabled": true,
    "scheme": "com.enejlicina.sitransit",
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.enejlicina.sitransit",
      "deploymentTarget": "15.1",
      "associatedDomains": ["applinks:verify.enejlicina.com"],
      "buildNumber": "1",
      "infoPlist": {
        "ITSAppUsesNonExemptEncryption": false
      }
    },
    "android": {
      "package": "com.enejlicina.sitransit",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/app-icon-android.png",
        "backgroundColor": "#FFFFFF"
      },
      "permissions": [
        "android.permission.ACCESS_COARSE_LOCATION",
        "android.permission.ACCESS_FINE_LOCATION"
      ]
    },

    "plugins": [
      [
        "expo-router"
      ],
      [
        "expo-location",
        {
          "locationAlwaysAndWhenInUsePermission": "We need your location to show your position on the map.",
          "locationAlwaysPermission": "We need your location to show your position on the map.",
          "locationWhenInUsePermission": "We need your location to show your position on the map."
        }
      ],
      "expo-localization",
      [
        "expo-build-properties",
        {
          "ios": {
            "useFrameworks": "static",
            "deploymentTarget": "15.1"
          },
          "android": {
            "minSdkVersion": 24
          }
        }
      ]
    ],
    "extra": {
      "eas": {
        "projectId": "17569bb2-a2e9-4fce-9fff-5ac600d12118"
      }
    }
  }
};