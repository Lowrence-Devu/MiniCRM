import React from 'react';
import { View } from 'react-native';
import { Button, TextInput, Text, HelperText } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation';
import { Formik } from 'formik';
import * as Yup from 'yup';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const schema = Yup.object().shape({
    name: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(4).required('Required'),
  });
  return (
    <Formik
      initialValues={{ name: '', email: '', password: '' }}
      validationSchema={schema}
      onSubmit={() => navigation.goBack()}
    >
      {({ handleChange, handleSubmit, values, errors, touched }) => (
        <View style={{ padding: 16, gap: 12 }}>
          <Text variant="headlineMedium">Create account</Text>
          <TextInput label="Name" value={values.name} onChangeText={handleChange('name')} />
          <HelperText type="error" visible={!!(touched.name && errors.name)}>{touched.name && errors.name}</HelperText>
          <TextInput label="Email" value={values.email} onChangeText={handleChange('email')} autoCapitalize="none" />
          <HelperText type="error" visible={!!(touched.email && errors.email)}>{touched.email && errors.email}</HelperText>
          <TextInput label="Password" value={values.password} onChangeText={handleChange('password')} secureTextEntry />
          <HelperText type="error" visible={!!(touched.password && errors.password)}>{touched.password && errors.password}</HelperText>
          <Button mode="contained" onPress={() => handleSubmit()}>Register</Button>
        </View>
      )}
    </Formik>
  );
};

export default RegisterScreen;


