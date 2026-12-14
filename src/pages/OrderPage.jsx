import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

function OrderPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [messageSeverity, setMessageSeverity] = useState('success');
  // Флаг «черновик прочитан»: до этого момент сохраняющий эффект
  // не пишет в localStorage, иначе он затрёт сохранённый черновик
  // пустым начальным состоянием formData.
  const [isDraftLoaded, setIsDraftLoaded] = useState(false);

  // Ошибки — производное значение: вычисляются из formData при каждом рендере
  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  // Чтение черновика из localStorage после первого рендера.
  // useEffect нужен, потому что localStorage — внешняя по отношению к React система.
  useEffect(() => {
    const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
    if (!savedDraft) {
      setIsDraftLoaded(true);
      return;
    }
    try {
      const parsedDraft = JSON.parse(savedDraft);
      setFormData({
        ...initialFormData,
        ...parsedDraft
      });
    } catch {
      // Повреждённые данные удаляем
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    }
    setIsDraftLoaded(true);
  }, []);

  // Сохранение черновика при каждом изменении formData.
  // Пустая форма не сохраняется, а удаляет ключ: так черновик
  // исчезает после отправки и после очистки.
  useEffect(() => {
    if (!isDraftLoaded) {
      return;
    }
    const isFormEmpty =
      !formData.name && !formData.email && !formData.phone && !formData.comment;
    if (isFormEmpty) {
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    } else {
      localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, isDraftLoaded]);

  // Универсальный обработчик изменения полей
  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте поля формы.');
      setMessageSeverity('warning');
      return;
    }

    // В реальном проекте здесь будет отправка данных на backend API
    console.table(formData);
    setFormMessage('Заявка подготовлена. Данные выведены в консоль.');
    setMessageSeverity('success');
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  function handleResetDraft() {
    setFormData(initialFormData);
    setFormMessage('');
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  return (
    <main>
      <Paper component="section" elevation={2} sx={{ p: 3, display: 'grid', gap: 3 }}>
        <Box>
          <Typography variant="h5" component="h2" gutterBottom>
            Заявка на консультацию
          </Typography>
          <Typography color="text.secondary">
            Заполните форму. Данные сохраняются как черновик в браузере.
          </Typography>
        </Box>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'grid', gap: 2 }}
        >
          <FormField
            label="Имя"
            name="name"
            value={formData.name}
            error={isSubmitted ? errors.name : ''}
            onChange={handleFieldChange}
            placeholder="Введите имя"
          />
          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={isSubmitted ? errors.email : ''}
            onChange={handleFieldChange}
            placeholder="example@mail.ru"
          />
          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            error={isSubmitted ? errors.phone : ''}
            onChange={handleFieldChange}
            placeholder="+7 999 000-00-00"
          />
          <FormField
            label="Комментарий"
            name="comment"
            value={formData.comment}
            error={isSubmitted ? errors.comment : ''}
            onChange={handleFieldChange}
            placeholder="Кратко опишите задачу"
            as="textarea"
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" type="submit">
              Отправить заявку
            </Button>
            <Button variant="outlined" type="button" onClick={handleResetDraft}>
              Очистить черновик
            </Button>
          </Stack>
          {formMessage && (
            <Alert severity={messageSeverity} aria-live="polite">
              {formMessage}
            </Alert>
          )}
        </Box>
      </Paper>
    </main>
  );
}

export default OrderPage;
