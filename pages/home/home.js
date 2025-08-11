// blank/pages/home/home.js
Page({
  data: {
    currentStep: 1,
    formData: {
      ocupacion: '',
      departamento: '',
      ciudad: '',
      direccion: '',
      tipoDocumento: '',
      numeroTelefono: '',
      numeroDocumento: '',
      genero: '',
      fechaNacimiento: '',
      comoEnteraste: '',
      apoyoEquipo: '',
      aceptoTerminos: false,
    },
    cityListForPicker: [], // <-- NUEVA propiedad

    ocupacionOptions: [
      { value: 'Estudiante', label: 'Estudiante' },
      { value: 'Empresario', label: 'Empresario' },
      { value: 'Empleado', label: 'Empleado' },
      { value: 'Independiente', label: 'Independiente' },
      { value: 'Pensionado', label: 'Pensionado' },
      { value: 'Otro', label: 'Otro' },
    ],
    tipoDocumentoOptions: [
      { value: 'CC', label: 'Cédula de Ciudadanía' },
      { value: 'TI', label: 'Tarjeta de Identidad' },
      { value: 'PA', label: 'Pasaporte' },
    ],
    departamentoOptions: [
      { value: 'Boyacá', label: 'Boyacá' },
      { value: 'Cundinamarca', label: 'Cundinamarca' },
      { value: 'Antioquia', label: 'Antioquia' },
    ],
    ciudadOptions: {
      'Boyacá': [
        { value: 'Aquitania', label: 'Aquitania' },
        { value: 'Tunja', label: 'Tunja' }
      ],
      'Cundinamarca': [
        { value: 'Bogotá', label: 'Bogotá' },
        { value: 'Zipaquirá', label: 'Zipaquirá' }
      ],
      'Antioquia': [
        { value: 'Medellín', label: 'Medellín' },
        { value: 'Envigado', label: 'Envigado' }
      ]
    },
    generoOptions: [
      { value: 'Masculino', label: 'Masculino' },
      { value: 'Femenino', label: 'Femenino' },
      { value: 'Otro', label: 'Otro' },
    ],
    comoEnterasteOptions: [
      { value: 'Amigo', label: 'De un amigo o compañero' },
      { value: 'Internet', label: 'Internet' },
      { value: 'Busqueda', label: 'Búsqueda' },
      { value: 'TikTok', label: 'TikTok' },
      { value: 'Instagram', label: 'Instagram' },
      { value: 'Youtube', label: 'Youtube' },
      { value: 'Facebook', label: 'Facebook' },
    ],
    progressBarSteps: [
      { id: 1, completed: false },
      { id: 2, completed: false },
      { id: 3, completed: false },
      { id: 4, completed: false },
      { id: 5, completed: false },
    ],
  },

  onLoad() {
    console.log("Página Home cargada para el formulario multipaso.");
    this.updateProgressBar(this.data.currentStep);
  },

  onInputChange(e) {
    const { field } = e.target.dataset;
    this.setData({
      [`formData.${field}`]: e.detail.value,
    });
  },

  onRadioChange(e) {
    const { field } = e.target.dataset;
    this.setData({
      [`formData.${field}`]: e.detail.value,
    });
  },

  onTermsCheckboxChange(e) {
    this.setData({
      'formData.aceptoTerminos': e.detail.value.length > 0,
    });
  },

  validateStep(step) {
    const data = this.data.formData;
    switch (step) {
      case 1:
        return !!data.tipoDocumento && !!data.numeroTelefono && !!data.numeroDocumento && !!data.genero && !!data.fechaNacimiento;
      case 2:
        return !!data.departamento && !!data.ciudad && !!data.direccion;
      case 3:
        return !!data.ocupacion;
      case 4:
        return !!data.comoEnteraste;
      case 5:
        return !!data.apoyoEquipo && data.aceptoTerminos;
      default:
        return false;
    }
  },

  updateProgressBar(newStep) {
    const totalSteps = this.data.progressBarSteps.length;
    const newProgressBarSteps = this.data.progressBarSteps.map(step => ({
      ...step,
      completed: step.id < newStep,
      isLast: step.id === totalSteps
    }));
    this.setData({ progressBarSteps: newProgressBarSteps });
  },

  nextStep() {
    const { currentStep } = this.data;
    if (this.validateStep(currentStep)) {
      if (currentStep < this.data.progressBarSteps.length) {
        this.setData({ currentStep: currentStep + 1 });
        this.updateProgressBar(currentStep + 1);
      } else {
        this.viewPlans();
      }
    } else {
      my.showToast({
        content: 'Por favor, completa todos los campos requeridos para continuar.',
        type: 'fail',
        duration: 2000,
      });
    }
  },

  previousStep() {
    const { currentStep } = this.data;
    if (currentStep > 1) {
      this.setData({ currentStep: currentStep - 1 });
      this.updateProgressBar(currentStep - 1);
    }
  },

  viewPlans() {
    console.log("Datos del formulario finalizados:", this.data.formData);
    my.navigateTo({
      url: '/pages/planes/planes',
      success() {
        console.log('Navegación a la página de planes exitosa');
      },
      fail(e) {
        console.error('Error al navegar a la página de planes:', e);
        my.showToast({
          content: 'Error al cargar los planes.',
          type: 'fail',
          duration: 2000,
        });
      }
    });
  },

  onDepartmentChange(e) {
    const selectedDepartment = this.data.departamentoOptions[e.detail.value].value;
    const cities = this.data.ciudadOptions[selectedDepartment] || [];
    const cityLabels = cities.map(city => city.label);

    this.setData({
      'formData.departamento': selectedDepartment,
      'formData.ciudad': '',
      cityListForPicker: cityLabels,
    });
  },

  onCityChange(e) {
    const selectedIndex = e.detail.value;
    const departamento = this.data.formData.departamento;
    const cities = this.data.ciudadOptions[departamento] || [];
    const selectedCity = (cities[selectedIndex] && cities[selectedIndex].value) || '';
  
    this.setData({
      'formData.ciudad': selectedCity
    });
  },
  

  onTipoDocumentoChange(e) {
    const selectedDocType = this.data.tipoDocumentoOptions[e.detail.value].value;
    this.setData({
      'formData.tipoDocumento': selectedDocType,
    });
  },

  onGeneroChange(e) {
    const selectedGenero = this.data.generoOptions[e.detail.value].value;
    this.setData({
      'formData.genero': selectedGenero,
    });
  }
});
