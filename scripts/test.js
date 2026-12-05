import { Processor } from "../dist/processor-ts.js";

console.log('Test start! \n');

const processor = new Processor();

processor
    .setData('d')
    .setProcessesData([
        {
            name: 'length',
            action: (symbol) => symbol.length >= 1,
        }, {
            name: 'start',
            action: () => false,
            relations: [
                'startsWithSymbol',
                'startsWithLexeme',
            ],
            options: {
                operator: 'or',
            }
        }, {
            lazy: true,
            name: 'startsWithSymbol',
            action: (symbol) => /[a-zA-Z]/.test(symbol),
        }, {
            lazy: true,
            name: 'startsWithLexeme',
            action: (symbol) => '!doctype'.startsWith(symbol),
        }, {
            name: 'final',
            action: (symbol) => ! /[\s\/>]/.test(symbol),
        }, {
            lazy: true,
            name: 'symbol',
            action: (symbol) => /[\w\-:.<\\]/.test(symbol),
        },
    ]);

console.log(processor);
console.log(processor.processes.get('symbol'));
console.log(processor.process());
console.log(processor.results);

/**
 * @todo Исправить кэщтрование и сделать правильную передачу опций по стоям.
 */
