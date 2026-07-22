import { useEffect, useRef, useState } from "react";

//console.log('Estoy en UseCalculator');

enum Operator {
    add = '+',
    subtract = '-',
    multiply = '*',
    divide = '/',
}

export const UseCalculator = () => {

    const [formula, setFormula] = useState('0');

    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');

    const lastOperation = useRef<Operator | undefined>(undefined);

    useEffect(() => {
        if (lastOperation.current) {
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        } else {
            setFormula(number);
        }
    }, [number]);

    useEffect(() => {
        const subResult = calculateSubResult();
        setPrevNumber(`${subResult}`);
    }, [formula]);

    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current = undefined;
    };

    const toggleSign = () => {
        if (number.includes('-')) {
            return setNumber(number.replace('-', ''));
        }

        setNumber('-' + number);
    };

    const deleteLast = () => {
        let currentSign = '';
        let temporalNumber = number;

        if (number.includes('-')) {
            currentSign = '-';
            temporalNumber = number.substring(1);
        }

        if (temporalNumber.length > 1) {
            return setNumber(currentSign + temporalNumber.slice(0, -1));
        }

        setNumber('0');
    };

    const setOperation = (operation: Operator) => {
        const currentNumber = number.endsWith('.') ? number.slice(0, -1) : number;
        const result = lastOperation.current ? calculateSubResult() : Number(currentNumber);

        setFormula(`${result} ${operation} 0`);
        setPrevNumber(`${result}`);
        setNumber('0');
        lastOperation.current = operation;
    };

    const divideOperation = () => setOperation(Operator.divide);

    const multiplyOperation = () => setOperation(Operator.multiply);

    const subtractOperation = () => setOperation(Operator.subtract);

    const addOperation = () => setOperation(Operator.add);

    const calculateSubResult = () => {
        const [firstValue, operation, secondValue] = formula.split(' ');

        const num1 = Number(firstValue);
        const num2 = Number(secondValue); // NaN

        if (isNaN(num2)) return num1;

        switch (operation) {
            case Operator.add:
                return num1 + num2;

            case Operator.subtract:
                return num1 - num2;

            case Operator.multiply:
                return num1 * num2;

            case Operator.divide:
                return num1 / num2;

            default:
                throw new Error(`Operation ${operation} not implemented`);
        }
    };

    const calculateResult = () => {
        const result = calculateSubResult();
        setFormula(`${result}`);
        setNumber(`${result}`);

        lastOperation.current = undefined;
        setPrevNumber('0');
    };



    const buildNumber = (numberString: string) => {
        // Verificar si ya existe el punto decimal
        if (number.includes('.') && numberString === '.') return;

        if (number.startsWith('0') || number.startsWith('-0')) {
            if (numberString === '.') {
                return setNumber(number + numberString);
            }

            // Evaluar si es otro cero y no hay punto
            if (numberString === '0' && number.includes('.')) {
                return setNumber(number + numberString);
            }

            // Evaluar si es diferente de cero, no hay punto y es el primer número
            if (numberString !== '0' && !number.includes('.')) {
                return setNumber(number.startsWith('-') ? `-${numberString}` : numberString);
            }

            // Evitar el 0000000.00
            if (numberString === '0' && !number.includes('.')) {
                return;
            }
        }

        setNumber(number + numberString);
    };

    //console.log('Render Hook:', { formula, number });
    return {
        //Props
        formula,
        number,
        prevNumber,


        //metodos
        buildNumber,
        clean,
        toggleSign,
        deleteLast,

        divideOperation,
        multiplyOperation,
        subtractOperation,
        addOperation,
        calculateResult,
    };
};
