import React, { useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  SectionList,
  StatusBar,
  Switch,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  VirtualizedList,
  StyleSheet,
  Platform,
  Alert
} from 'react-native';

const App = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [text, setText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // ActivityIndicator example
  const [animating, setAnimating] = useState(true);

  // FlatList example data
  const DATA = [
    { id: '1', title: 'First Item' },
    { id: '2', title: 'Second Item' },
    { id: '3', title: 'Third Item' },
  ];

  // SectionList example data
  const SECTION_DATA = [
    {
      title: 'Main dishes',
      data: ['Pizza', 'Burger', 'Risotto'],
    },
    {
      title: 'Sides',
      data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
    },
  ];

  // VirtualizedList example
  const getItem = (data, index) => ({
    id: Math.random().toString(12).substring(0),
    title: `Item ${index + 1}`
  });

  const getItemCount = (data) => 50;

  const Item = ({ title }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView>
        {/* ActivityIndicator */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>ActivityIndicator</Text>
          <ActivityIndicator size="large" />
        </View>

        {/* Button */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>Button</Text>
          <Button
            title="Press me"
            onPress={() => Alert.alert('Simple Button pressed')}
          />
        </View>

        {/* FlatList */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>FlatList</Text>
          <FlatList
            data={DATA}
            renderItem={({ item }) => <Item title={item.title} />}
            keyExtractor={item => item.id}
            horizontal
            style={styles.flatList}
          />
        </View>

        {/* Image */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>Image</Text>
          <Image
            source={{
              uri: 'https://reactnative.dev/docs/assets/p_cat2.png',
            }}
            style={styles.image}
          />
        </View>

        {/* ImageBackground */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>ImageBackground</Text>
          <ImageBackground
            source={{ uri: 'https://reactnative.dev/docs/assets/p_cat2.png' }}
            resizeMode="cover"
            style={styles.backgroundImage}
          >
            <Text style={styles.backgroundText}>Inside</Text>
          </ImageBackground>
        </View>

        {/* KeyboardAvoidingView */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>KeyboardAvoidingView</Text>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
          >
            <TextInput
              placeholder="Type here..."
              style={styles.textInput}
            />
          </KeyboardAvoidingView>
        </View>

        {/* Modal */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>Modal</Text>
          <Button
            title="Open Modal"
            onPress={() => setModalVisible(true)}
          />
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              setModalVisible(!modalVisible);
            }}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text style={styles.modalText}>Hello World!</Text>
                <Pressable
                  style={[styles.button, styles.buttonClose]}
                  onPress={() => setModalVisible(!modalVisible)}
                >
                  <Text style={styles.textStyle}>Hide Modal</Text>
                </Pressable>
              </View>
            </View>
          </Modal>
        </View>

        {/* Pressable */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>Pressable</Text>
          <Pressable
            onPress={() => Alert.alert('Pressed!')}
            style={({ pressed }) => [
              {
                backgroundColor: pressed ? 'rgb(210, 230, 255)' : 'white',
              },
              styles.pressable,
            ]}
          >
            {({ pressed }) => (
              <Text style={styles.pressableText}>
                {pressed ? 'Pressed!' : 'Press Me'}
              </Text>
            )}
          </Pressable>
        </View>

        {/* RefreshControl */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>RefreshControl</Text>
          <ScrollView
            contentContainerStyle={styles.refreshScrollView}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            <Text>Pull down to refresh</Text>
          </ScrollView>
        </View>

        {/* ScrollView */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>ScrollView</Text>
          <ScrollView style={styles.demoScrollView}>
            <Text style={styles.scrollItem}>Scroll item #1</Text>
            <Text style={styles.scrollItem}>Scroll item #2</Text>
            <Text style={styles.scrollItem}>Scroll item #3</Text>
            <Text style={styles.scrollItem}>Scroll item #4</Text>
            <Text style={styles.scrollItem}>Scroll item #5</Text>
          </ScrollView>
        </View>

        {/* SectionList */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>SectionList</Text>
          <SectionList
            sections={SECTION_DATA}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => <Item title={item} />}
            renderSectionHeader={({ section: { title } }) => (
              <Text style={styles.sectionHeader}>{title}</Text>
            )}
            style={styles.sectionList}
          />
        </View>

        {/* Switch */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>Switch</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={() => setIsEnabled(previousState => !previousState)}
            value={isEnabled}
          />
        </View>

        {/* Text */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>Text</Text>
          <Text style={styles.textExample}>
            I am bold
            <Text style={styles.boldText}> and I am red!</Text>
          </Text>
        </View>

        {/* TextInput */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>TextInput</Text>
          <TextInput
            style={styles.textInput}
            placeholder="You can type in me"
            onChangeText={newText => setText(newText)}
            defaultValue={text}
          />
        </View>

        {/* TouchableHighlight */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>TouchableHighlight</Text>
          <TouchableHighlight
            onPress={() => Alert.alert('TouchableHighlight pressed')}
            underlayColor="white"
          >
            <View style={styles.touchableButton}>
              <Text style={styles.touchableText}>TouchableHighlight</Text>
            </View>
          </TouchableHighlight>
        </View>

        {/* TouchableOpacity */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>TouchableOpacity</Text>
          <TouchableOpacity
            onPress={() => Alert.alert('TouchableOpacity pressed')}
          >
            <View style={styles.touchableButton}>
              <Text style={styles.touchableText}>TouchableOpacity</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* TouchableWithoutFeedback */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>TouchableWithoutFeedback</Text>
          <TouchableWithoutFeedback
            onPress={() => Alert.alert('TouchableWithoutFeedback pressed')}
          >
            <View style={styles.touchableButton}>
              <Text style={styles.touchableText}>TouchableWithoutFeedback</Text>
            </View>
          </TouchableWithoutFeedback>
        </View>

        {/* View */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>View</Text>
          <View style={styles.viewExample}>
            <Text>I'm inside a View!</Text>
          </View>
        </View>

        {/* VirtualizedList */}
        <View style={styles.componentSection}>
          <Text style={styles.componentTitle}>VirtualizedList</Text>
          <VirtualizedList
            data={[]}
            initialNumToRender={4}
            renderItem={({ item }) => <Item title={item.title} />}
            keyExtractor={item => item.id}
            getItemCount={getItemCount}
            getItem={getItem}
            style={styles.virtualizedList}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  componentSection: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  componentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  item: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 8,
    borderRadius: 5,
  },
  title: {
    fontSize: 16,
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
  },
  backgroundImage: {
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  keyboardView: {
    width: '100%',
  },
  textInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  pressable: {
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  pressableText: {
    fontSize: 16,
  },
  refreshScrollView: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  demoScrollView: {
    height: 150,
  },
  scrollItem: {
    padding: 10,
    fontSize: 16,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
    padding: 10,
    marginTop: 10,
  },
  sectionList: {
    height: 200,
  },
  textExample: {
    fontSize: 16,
  },
  boldText: {
    color: 'red',
    fontWeight: 'bold',
  },
  touchableButton: {
    backgroundColor: '#DDDDDD',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  touchableText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  viewExample: {
    padding: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    alignItems: 'center',
  },
  flatList: {
    height: 100,
  },
  virtualizedList: {
    height: 200,
  },
});

export default App;