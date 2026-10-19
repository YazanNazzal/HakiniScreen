import { View, StyleSheet, Text, TextInput, SafeAreaView, TouchableOpacity, Alert, Pressable } from "react-native"
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { StatusBar } from "expo-status-bar";
import { Colors } from "../Component/Colors";
import Checkbox from "react-native-checkbox-animated";
import { useState } from "react";
import { MaterialCommunityIcons } from '@expo/vector-icons';




function WelcomeScreen() {

  const [password, setPassword] = useState('');
  const [checked, setChecked] = useState(false);
  const [fontsLoaded] = useFonts({
    'Kufam': require('../assets/Fonts/Kufam-VariableFont_wght.ttf'),
    'Samim': require('../assets/Fonts/Samim.ttf'),
    'Samim-Medium': require('../assets/Fonts/Samim-Medium.ttf'),
    'Samim-Bold': require('../assets/Fonts/Samim-Bold.ttf'),

  });
 
  return <>
    <StatusBar barStyle={'dark-content'} />
    <SafeAreaView />
    <View style={styles.Container}>



      <View style={styles.IconCon}>

        <TouchableOpacity onPress={() => { console.log('back') }}>

          <Ionicons name="md-arrow-forward-outline" size={33} color={Colors.Btn} style={styles.backIcon} />

        </TouchableOpacity>

      </View>

      <View style={styles.TextContainerView}>

        <Text style={styles.TextHeader}>أهلا بك</Text>
        <Text style={styles.TextHeader}>من جديد</Text>
        <Text style={styles.SubText}>لنستكمل الرحلة، قم بتسجيل الدخول</Text>

      </View>

      <View style={styles.LoginContainer}>

        <Text style={styles.EmailLable}>البريد الإلكتروني</Text>
        <TextInput style={styles.InputEmail} placeholder='أدخل بريدك الإلكتروني' keyboardType='email-address' />
        <Text style={styles.PaswordLable}> كلمة المرور</Text>

        <TextInput style={styles.InputPasword} placeholder='أدخل كلمة المرور الخاصة بك'

          keyboardAppearance='default'
          maxLength='30'
          returnKeyType='go'
          secureTextEntry={true}
        />

        <View style={styles.Checkbox}>
          <Checkbox
            label='تذكري'
            onValueChange={val => setChecked(val)}
            checked={checked}
          />

        </View>

        <TouchableOpacity style={styles.ForgetBtn} onPress={() => console.log('Forget Password')}>
          <Text >هل نسيت كلمة المرور؟</Text>

        </TouchableOpacity>

        <TouchableOpacity style={styles.LoginBtn} onPress={() => (Alert.alert('Loged in'))}>

          <Text style={styles.LoginText}>تسجيل الدخول</Text>

        </TouchableOpacity>


        <View style={styles.NewAccount}>

          <Text style={[styles.NewAccountText, styles.NewAccountMsg]}>ليس لديك حساب؟</Text>

          <TouchableOpacity onPress={() => console.log('New Account')}>

            <Text style={[styles.NewAccountText, styles.NewAccountBtnMsg]}>لنبدأ الرحلة معاً</Text>

          </TouchableOpacity>



        </View>

      </View>

    </View>
  </>
}
export default WelcomeScreen

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.layout_Background

  },

  IconCon: {
    alignItems: 'flex-end',
    width: '100%'
  },

  backIcon: {
    marginTop: 20,
    marginRight: 40,
  },

  TextContainerView: {
    alignItems: 'flex-end',
    marginTop: 24,
    marginHorizontal: 40,
  },

  TextHeader: {
    color: Colors.Text_Blue,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600',
    fontFamily: 'Kufam'
  },

  SubText: {
    marginTop: 4,
    lineHeight: 24,
    fontSize: 15,
    color: Colors.Black_2,
    fontFamily: 'Samim'
  },

  LoginContainer: {
    marginTop: 104,
    marginHorizontal: 40,
    alignItems: 'flex-end',
  },

  EmailLable: {
    fontFamily: 'Samim-Medium',
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    color: Colors.Black_2,
    marginBottom: 4
  },

  InputEmail: {
    backgroundColor: Colors.White,
    width: '100%',
    height: 52,
    borderRadius: 28,
    fontFamily: 'Samim',
    fontSize: 15,
    lineHeight: 24,
    color: Colors.M_Text,
    textAlign: 'right',
    paddingRight: 24,
    paddingBottom: 8

  },

  PaswordLable: {
    fontFamily: 'Samim-Medium',
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    color: Colors.Black_2,
    marginBottom: 4,
    marginTop: 16,

  },

  InputPasword: {
    backgroundColor: Colors.White,
    width: '100%',
    height: 52,
    borderRadius: 28,
    fontFamily: 'Samim',
    fontSize: 15,
    lineHeight: 24,
    color: Colors.M_Text,
    textAlign: 'right',
    paddingRight: 24,
    paddingBottom: 8,

  },

  ForgetBtn: {
    color: Colors.Black_2,
    fontFamily: 'Samim',
    marginTop: 20,
    alignSelf: 'center'

  },
  LoginBtn: {
    alignSelf: 'center',
    marginTop: 104,
    borderRadius: 28,
    backgroundColor: Colors.Btn,
    marginHorizontal: 31,
    width: '75%',
    height: 52
  },

  LoginText: {
    color: Colors.White,
    fontFamily: 'Samim-Bold',
    fontSize: 15,
    alignSelf: 'center',
    marginHorizontal: 24,
    marginVertical: 14,
  },

  NewAccount: {
    marginTop: 32,
    alignSelf: 'center',
    flexDirection: 'row-reverse'
  },

  NewAccountText: {
    color: Colors.Black_2,
    fontSize: 15,
    lineHeight: 24
  },

  NewAccountBtnMsg: {
    fontWeight: '500',
    fontFamily: 'Samim-Medium',
  },

  NewAccountMsg: {
    fontFamily: 'Samim',
  },
  Checkbox: {
    alignItems: 'flex-end',
    left: 259,
  },

})