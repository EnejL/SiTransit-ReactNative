import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Modal, Button } from 'react-native';
import { useSettingsStore } from '../../store/settingsStore';
import { t } from '../../utils/i18n';

const SettingsScreen = () => {
  const { language, setLanguage } = useSettingsStore();
  const [modalVisible, setModalVisible] = useState(false);

  const openLink = (url: string) => {
    Linking.openURL(url).catch((err) => console.error('An error occurred', err));
  };

  const changeLanguage = (lang: 'en' | 'sl') => {
    setLanguage(lang);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.item} onPress={() => openLink('https://example.com/privacy')}>
        <Text style={styles.itemText}>{t('settings.privacy')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => openLink('https://example.com/terms')}>
        <Text style={styles.itemText}>{t('settings.terms')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => setModalVisible(true)}>
        <Text style={styles.itemText}>{t('settings.language')}</Text>
        <Text style={styles.languageText}>{language === 'en' ? t('settings.languageEn') : t('settings.languageSl')}</Text>
      </TouchableOpacity>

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
            <Text style={styles.modalText}>{t('settings.language')}</Text>
            <Button title={t('settings.languageEn')} onPress={() => changeLanguage('en')} />
            <Button title={t('settings.languageSl')} onPress={() => changeLanguage('sl')} />
            <Button title="Cancel" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 20,
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 18,
  },
  languageText: {
    fontSize: 16,
    color: '#888',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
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
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
