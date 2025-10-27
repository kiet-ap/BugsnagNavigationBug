/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import Bugsnag from '@bugsnag/react-native';
import BugsnagPerformance from '@bugsnag/react-native-performance';
import BugsnagPluginReactNavigationNativePerformance from '@bugsnag/plugin-react-navigation-performance';
import BugsnagPluginReactNavigation from '@bugsnag/plugin-react-navigation';

Bugsnag.start({
  plugins: [new BugsnagPluginReactNavigation()],
});

const bugsnagNavigationPlugin =
  new BugsnagPluginReactNavigationNativePerformance();

BugsnagPerformance.start({
  // TODO: ADD YOUR API KEY
  apiKey: '',
  plugins: [bugsnagNavigationPlugin],
});

AppRegistry.registerComponent(appName, () => App);
