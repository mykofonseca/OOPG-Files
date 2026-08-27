#!/bin/bash
# =========================================================
# Initial Setup Script - React Native (Expo)
# =========================================================
#
# What this script does:
#   1. Checks that Node.js and npm are installed
#   2. Scaffolds a new Expo project
#   3. Installs common libraries (navigation, HTTP client, storage)
#   4. Creates a clean folder structure (screens, components, etc.)
#   5. Writes a basic App.js wired up with navigation
#   6. Writes a sample HomeScreen
#
# Usage:
#   chmod +x setup-react-native.sh
#   ./setup-react-native.sh MyAppName
#
# If no name is passed, "MyApp" is used as the default.
# =========================================================

# Exit immediately if any command fails, so we don't continue
# with a broken/partial setup.
set -e

# ---------------------------------------------------------
# 0. Load nvm (if installed) so this non-interactive shell
#    can see the Node.js version you normally use.
# ---------------------------------------------------------
# Why this is needed: nvm adds Node to your PATH via your
# shell's rc file (.zshrc/.bashrc), which only runs for
# interactive shells. A script executed with ./script.sh
# runs in a non-interactive shell, so without this block
# `node` and `npm` would appear "not found" even though
# they're installed.
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    \. "$NVM_DIR/nvm.sh"
fi

# Use the first argument as the app name, or "MyApp" if none was given.
APP_NAME=${1:-MyApp}

echo ""
echo "==================================================="
echo " Creating React Native project (Expo): $APP_NAME"
echo "==================================================="
echo ""

# ---------------------------------------------------------
# 1. Check that Node.js is installed
# ---------------------------------------------------------
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install it first: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node -v)"

# ---------------------------------------------------------
# 2. Check that npm is available
# ---------------------------------------------------------
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. It usually ships with Node.js: https://www.npmjs.com/"
    exit 1
fi

echo "✅ npm found: $(npm -v)"
echo ""

# ---------------------------------------------------------
# 3. Scaffold the project with Expo
# ---------------------------------------------------------
echo "📦 Creating the app with create-expo-app..."
npx create-expo-app "$APP_NAME"

# Move into the newly created project folder.
# Everything from this point on runs inside $APP_NAME.
cd "$APP_NAME"

# ---------------------------------------------------------
# 4. Install common dependencies
# ---------------------------------------------------------
# - React Navigation: screen navigation (stack-based here)
# - react-native-screens / safe-area-context: required peer deps for navigation
# - axios: HTTP requests
# - AsyncStorage: simple local key-value storage
echo ""
echo "📦 Installing common dependencies (navigation, HTTP, storage)..."
npx expo install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npm install axios
npx expo install @react-native-async-storage/async-storage

# ---------------------------------------------------------
# 5. Create a basic folder structure
# ---------------------------------------------------------
# screens/     -> one file per app screen
# components/  -> reusable UI pieces
# services/    -> API calls, external integrations
# hooks/       -> custom React hooks
# context/     -> React Context providers (global state)
echo ""
echo "📁 Creating folder structure..."
mkdir -p src/screens src/components src/services src/hooks src/context

# ---------------------------------------------------------
# 6. Write a basic App.js with navigation already wired up
# ---------------------------------------------------------
cat > App.js << 'EOF'
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
EOF

# ---------------------------------------------------------
# 7. Write a sample HomeScreen
# ---------------------------------------------------------
cat > src/screens/HomeScreen.js << 'EOF'
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello, React Native! 🚀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
EOF

# ---------------------------------------------------------
# Done! Show next steps.
# ---------------------------------------------------------
echo ""
echo "==================================================="
echo " ✅ Project '$APP_NAME' created successfully!"
echo "==================================================="
echo ""
echo "To run the app now:"
echo ""
echo "   cd $APP_NAME"
echo "   npx expo start"
echo ""