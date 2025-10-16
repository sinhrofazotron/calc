import React, { useState } from 'react';

function RoomRenovationCalculator() {

  // useState используется для управления состоянием компонентов.

  //  Здесь мы определяем состояния для хранения значений, введенных пользователем.

  const [width, setWidth] = useState(0); // Ширина комнаты

  const [length, setLength] = useState(0); // Длина комнаты

  const [materialCost, setMaterialCost] = useState(0); // Стоимость материалов за квадратный метр

  const [laborCostPerHour, setLaborCostPerHour] = useState(0); // Стоимость работы в час

  const [hoursNeeded, setHoursNeeded] = useState(0); // Необходимое кол-во часов работы

  // Функция для расчета общей стоимости ремонта

  const calculateTotalCost = () => {

    const area = width * length; // Вычисляем площадь комнаты

    const materialTotalCost = area * materialCost; // Вычисляем стоимость материалов

    const laborTotalCost = laborCostPerHour * hoursNeeded; // Вычисляем стоимость работ

    return materialTotalCost + laborTotalCost; // Возвращаем общую стоимость

  };

  return (

    // JSX код для отображения формы и результатов

    <div>

      <h2>Калькулятор стоимости ремонта комнаты</h2>

      <div>

        <label>Ширина комнаты (м):</label>

        <input type="number" value={width} onChange={(e) => setWidth(parseFloat(e.target.value) || 0)} />

      </div>

      <div>

        <label>Длина комнаты (м):</label>

        <input type="number" value={length} onChange={(e) => setLength(parseFloat(e.target.value) || 0)} />

      </div>

      <div>

        <label>Стоимость материалов (руб/м²):</label>

        <input type="number" value={materialCost} onChange={(e) => setMaterialCost(parseFloat(e.target.value) || 0)} />

      </div>

      <div>

        <label>Стоимость работы за час (руб/час):</label>

        <input type="number" value={laborCostPerHour} onChange={(e) => setLaborCostPerHour(parseFloat(e.target.value) || 0)} />

      </div>

       <div>

        <label>Необходимое количество часов:</label>

        <input type="number" value={hoursNeeded} onChange={(e) => setHoursNeeded(parseFloat(e.target.value) || 0)} />

      </div>

      <div>

        <h3>Общая стоимость: {calculateTotalCost().toFixed(2)} руб</h3>

      </div>

    </div>

  );

}

export default RoomRenovationCalculator;

