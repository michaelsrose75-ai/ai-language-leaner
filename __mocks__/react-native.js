const React = require('react');

function createSimple(name) {
  return function Simple(props) {
    return React.createElement(name, props, props.children || null);
  };
}

const View = createSimple('View');
const Text = createSimple('Text');
const TextInput = createSimple('TextInput');
const ScrollView = createSimple('ScrollView');
const TouchableOpacity = createSimple('TouchableOpacity');
function FlatList(props) {
  const React = require('react');
  const children = (props.data || []).map((d, i) => {
    const rendered = props.renderItem({ item: d, index: i });
    return React.createElement('View', { key: String(i) }, rendered);
  });
  return React.createElement('View', props, children);
}
function Button(props) {
  const React = require('react');
  const child = props.title != null ? props.title : props.children;
  return React.createElement('Button', props, child || null);
}
const Switch = createSimple('Switch');

const StyleSheet = {
  create: (s) => s
};

const PermissionsAndroid = {
  request: jest.fn(() => Promise.resolve('granted')),
  PERMISSIONS: { RECORD_AUDIO: 'android.permission.RECORD_AUDIO' },
  RESULTS: { GRANTED: 'granted' }
};

const Platform = { OS: 'android' };

const AppRegistry = { registerComponent: () => {} };

const Alert = {
  alert: jest.fn()
};

module.exports = {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Button,
  Switch,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  AppRegistry,
  Alert,
};
