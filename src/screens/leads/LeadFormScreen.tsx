import React from 'react';
import { View } from 'react-native';
import { Button, TextInput, HelperText } from 'react-native-paper';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch } from '@/store/useStoreHooks';
import { addLead, updateLead } from '@/store/slices/leadsSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation';
import type { Lead } from '@/types';

const LeadSchema = Yup.object().shape({
  title: Yup.string().required('Required'),
  value: Yup.number().min(0).required('Required'),
  status: Yup.string().oneOf(['New', 'Contacted', 'Converted', 'Lost']).required('Required'),
});

type Props = NativeStackScreenProps<RootStackParamList, 'LeadForm'>;

const LeadFormScreen: React.FC<Props> = ({ route, navigation }) => {
  const dispatch = useAppDispatch();
  const customerId = route.params?.customerId ?? 1;

  return (
    <Formik
      initialValues={{
        title: '',
        description: '',
        status: 'New' as const,
        value: 0,
      }}
      validationSchema={LeadSchema}
      onSubmit={values => {
        const payload: Lead = {
          id: Date.now(),
          customerId,
          createdAt: new Date().toISOString(),
          ...values,
        } as Lead;
        dispatch(addLead(payload));
        navigation.goBack();
      }}
    >
      {({ handleChange, handleSubmit, values, errors, touched }) => (
        <View style={{ padding: 16, gap: 12 }}>
          <TextInput label="Title" value={values.title} onChangeText={handleChange('title')} />
          <HelperText type="error" visible={!!(touched.title && errors.title)}>{touched.title && errors.title}</HelperText>
          <TextInput label="Description" value={values.description} onChangeText={handleChange('description')} />
          <TextInput label="Status" value={values.status} onChangeText={handleChange('status')} />
          <HelperText type="error" visible={!!(touched.status && errors.status)}>{touched.status && errors.status}</HelperText>
          <TextInput label="Value" value={String(values.value)} onChangeText={handleChange('value')} keyboardType="numeric" />
          <HelperText type="error" visible={!!(touched.value && errors.value)}>{touched.value && errors.value}</HelperText>
          <Button mode="contained" onPress={() => handleSubmit()}>Save</Button>
        </View>
      )}
    </Formik>
  );
};

export default LeadFormScreen;


