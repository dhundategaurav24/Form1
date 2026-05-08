import React, { useState } from 'react';
import {
  Button,
  Cascader,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Mentions,
  Segmented,
  Select,
  TreeSelect,
} from 'antd';
import axios from 'axios';

const { RangePicker } = DatePicker;

const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 6 },
  },
  wrapperCol: {
    xs: { span: 24 },
    sm: { span: 14 },
  },
};

const Contact = () => {

    const [Fname,setFname]=useState('')
    const [Email,setEmail]=useState('')
    const [mobile,setmobile]=useState('')
    const [Address,setaddress]=useState('')
    const [DOB,setDOB]=useState('')

    const body ={
      Fname:Fname,
      Email:Email,
      mobile:mobile,
      Address:Address,
      DOB:DOB,
    }

    const handel = ()=>{
      axios.post('https://proxstream.online/public/contact-form',body)
     .then(response => {
      alert(response.data);
     })
    .catch(error =>{
      alert('There was an error!',error);
    }
    );
  }

  const [form] = Form.useForm();
  const variant = Form.useWatch('variant', form);
  return (
    <>
    <h1>contact me</h1>
    <Form
      {...formItemLayout}
      form={form}
      onFinish={handel}
      variant={variant || 'filled'}
      style={{ maxWidth: 600 }}
      initialValues={{ variant: 'filled' }}
    >
      {/* <Form.Item label="Form variant" name="variant">
        <Segmented options={['outlined', 'filled', 'borderless', 'underlined']} />
      </Form.Item> */}

      <Form.Item label="Full Name" value={Fname} onChange={(e)=>setFname(e.target.value)}   name="Input" rules={[{ required: true, message: 'Please Enter name' }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Email"  value={Email} onChange={(e)=>setEmail(e.target.value)} name="InputEmail" rules={[{ required: true, message: 'Please Enter Email ' }]}>
    
        <Input />
      </Form.Item>

      <Form.Item
        label="mobile Number"
        value={mobile}
        onChange={(e)=>setmobile(e.target.value)}
        name="InputNumber"
        rules={[{ required: true, message: 'Please enter Number' }]}
      >
        <InputNumber style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        label="Address"
        value={Address}
         onChange={(e)=>setmobile(e.target.value)}
        name="TextArea"
        rules={[{ required: true, message: 'Please Enter Address' }]}
      >
        <Input.TextArea />
      </Form.Item>

      <Form.Item
        label="Mentions"
        value={Mentions}
         onChange={(e)=>setmobile(e.target.value)}
        name="Mentions"
        rules={[{ required: true, message: 'Please Enter maintaions' }]}
      >
        <Mentions />
      </Form.Item>

     
   

   


      <Form.Item
        label="DOB"
        name="DatePicker"
        
      >
        <DatePicker />
      </Form.Item>

     

      <Form.Item label={null}>
         onChange={(e)=>setButton(e.target.value)}
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
    </>
  );
};

export default Contact