const RAW = [
// ===== SLICING (15) =====
{c:"Slicing", k:`lista = [10,20,30,40,50]
print(lista[::-1][2])`, q:"¿Qué imprime el código?",
 o:[["30",1,"lista[::-1] invierte la lista → [50,40,30,20,10]. El índice 2 de ESA lista invertida es 30. Acertaste: primero se resuelve el slice completo, luego se indexa el resultado."],
    ["40",0,"40 sería el índice 2 de la lista ORIGINAL, pero el slice [::-1] ya invirtió el orden antes de indexar — estás indexando la lista sin invertir."],
    ["20",0,"20 es el índice 2 contando desde el final sin invertir del todo. Recuerda: [::-1] crea una lista nueva invertida completa, ANTES de aplicar el [2]."],
    ["Error, no se puede indexar dos veces seguidas",0,"Sí se puede: un slice devuelve una lista nueva, y esa lista se puede volver a indexar sin problema."]]},

{c:"Slicing", k:`t = (1,2,3,4,5,6)
print(t[1:5:2])`, q:"¿Qué imprime el código?",
 o:[["(2, 4)",1,"t[1:5:2] toma desde el índice 1 hasta antes del 5, saltando de 2 en 2: índices 1 y 3 → valores 2 y 4."],
    ["(2, 3, 4)",0,"Ese sería el resultado sin el paso 2 (t[1:5]). El tercer número del slice es el 'step', que salta elementos."],
    ["(1, 3)",0,"Estás tomando los índices en vez de los valores. t[1:5:2] selecciona los VALORES en los índices 1 y 3, que son 2 y 4."],
    ["Error de sintaxis",0,"La sintaxis slice[inicio:fin:paso] es completamente válida en tuplas y listas."]]},

{c:"Slicing", k:`lista = [[1,2],[3,4],[5,6]]
print(lista[1][0])`, q:"¿Qué imprime el código?",
 o:[["3",1,"lista[1] es el segundo sub-elemento [3,4]. De ese, [0] es el primer valor: 3."],
    ["1",0,"1 está en lista[0][0], no en lista[1][0]. Revisa el primer índice: 1 apunta al segundo sub-elemento, no al primero."],
    ["4",0,"4 es lista[1][1], no lista[1][0]. El segundo corchete pide el primer elemento (índice 0) del sub-elemento."],
    ["[3, 4]",0,"Eso sería solo lista[1] sin el segundo índice. Como sí se aplica [0] después, el resultado es un solo número, no la sublista completa."]]},

{c:"Slicing", k:`s = "programacion"
print(s[-4:-1])`, q:"¿Qué imprime el código?",
 o:[["'cio'",1,"Contando desde el final: -4 es la 'c', -1 (exclusivo) corta antes de la 'n' final. El resultado son los caracteres 'c','i','o'."],
    ["'cion'",0,"Incluye una letra de más. El límite -1 es EXCLUSIVO, así que la última 'n' no entra en el resultado."],
    ["'ación'",0,"Ese rango correspondería a índices distintos; -4 no cae en la 'a', cae en la 'c' de 'cion'."],
    ["'ion'",0,"Falta un carácter al inicio. -4 sí incluye la 'c', que estás dejando fuera."]]},

{c:"Slicing", k:`t = (('a',1), ('b',2), ('c',3))
print(t[-1][-1])`, q:"¿Qué imprime el código?",
 o:[["3",1,"t[-1] es la última tupla ('c',3). De esa, [-1] es su último valor: 3."],
    ["'c'",0,"'c' es t[-1][0], no t[-1][-1]. El segundo [-1] pide el ÚLTIMO elemento de la sub-tupla, que es el número, no la letra."],
    ["('c', 3)",0,"Eso es solo t[-1] sin aplicar el segundo índice. Como el código sí tiene [-1] otra vez, el resultado es un solo valor."],
    ["Error",0,"No hay error: t[-1] devuelve una tupla de 2 elementos, y esa tupla sí se puede indexar de nuevo con [-1]."]]},

{c:"Slicing", k:`lista = [5,10,15,20,25,30]
print(lista[2:][-1])`, q:"¿Qué imprime el código?",
 o:[["30",1,"lista[2:] descarta los primeros 2 elementos → [15,20,25,30]. El [-1] de esa lista nueva es 30, el último."],
    ["25",0,"25 sería el penúltimo. El [-1] pide el ÚLTIMO elemento de la lista recortada, que sigue siendo 30."],
    ["20",0,"20 quedó en el medio de la lista recortada [15,20,25,30], no es ni el primero ni el último."],
    ["15",0,"15 es el PRIMER elemento después del slice, pero [-1] pide el último, no el primero."]]},

{c:"Slicing", k:`lista = ['a','b','c','d','e']
print(lista[::2])`, q:"¿Qué imprime el código?",
 o:[["['a', 'c', 'e']",1,"Sin definir inicio/fin y con paso 2, se toman los elementos en índices 0,2,4 → 'a','c','e'."],
    ["['b', 'd']",0,"Esos son los índices IMPARES (1,3). El paso 2 empezando en el índice 0 (por defecto) toma los índices PARES."],
    ["['a', 'b', 'c']",0,"Eso ignora el paso 2; sin él, sería lista[:3]. Con step=2 se saltan elementos, no se toman consecutivos."],
    ["Error de sintaxis",0,"lista[::2] es válido: inicio y fin vacíos significan 'toda la lista', y el 2 final es el paso."]]},

{c:"Slicing", k:`matriz = [[1,2,3],[4,5,6],[7,8,9]]
print(matriz[-1][-2])`, q:"¿Qué imprime el código?",
 o:[["8",1,"matriz[-1] es la última fila [7,8,9]. De esa fila, [-2] es el penúltimo valor: 8."],
    ["9",0,"9 es matriz[-1][-1] (el último), no [-2] (el penúltimo). Cuenta un puesto más hacia la izquierda."],
    ["7",0,"7 es matriz[-1][-3] (el primero de la fila). [-2] apunta al valor del medio."],
    ["5",0,"5 pertenece a la fila del medio [4,5,6], no a la última fila que selecciona matriz[-1]."]]},

{c:"Slicing", k:`t = (100,200,300,400,500)
print(t[1:4][1])`, q:"¿Qué imprime el código?",
 o:[["300",1,"t[1:4] da (200,300,400). El [1] de ESA tupla nueva (no de la original) es 300."],
    ["200",0,"200 es el índice 0 de la tupla recortada (200,300,400), no el índice 1 que pide el código."],
    ["400",0,"400 es el índice 2 de la tupla recortada. El [1] pide el segundo elemento, que es 300."],
    ["Error, la tupla ya fue recortada",0,"Un slice de una tupla sigue siendo una tupla indexable; no hay ninguna restricción para volver a indexarla."]]},

{c:"Slicing", k:`lista = [1,2,3,4,5]
lista[1:3] = [20,30,40]
print(lista)`, q:"¿Qué imprime el código?",
 o:[["[1, 20, 30, 40, 4, 5]",1,"Asignar a un slice REEMPLAZA esos elementos por los nuevos, sin importar si la cantidad coincide. [1:3] (índices 1 y 2) se reemplaza por 3 valores nuevos, y la lista crece."],
    ["[1, 20, 30, 4, 5]",0,"Eso asumiría que solo se reemplazan 2 posiciones por 2 valores. Pero se asignaron 3 valores nuevos, así que la lista final tiene 3 elementos ahí, no 2."],
    ["Error, no coinciden las longitudes",0,"En Python, al asignar a un slice, la lista de reemplazo NO necesita tener el mismo tamaño que el slice original — la lista se ajusta."],
    ["[1, 2, 20, 30, 40, 3, 4, 5]",0,"Esto insertaría sin eliminar nada. Pero lista[1:3]=... SÍ elimina los elementos originales en esas posiciones antes de insertar los nuevos."]]},

{c:"Slicing", k:`s = "abcdef"
print(s[::-2])`, q:"¿Qué imprime el código?",
 o:[["'fdb'",1,"Con paso -2, se recorre de derecha a izquierda tomando uno de cada dos: 'f' (índice 5), 'd' (índice 3), 'b' (índice 1)."],
    ["'ecd'",0,"Esas letras no siguen el patrón de saltar de 2 en 2 desde el final. El recorrido con paso -2 arranca en la ÚLTIMA letra, no en la penúltima."],
    ["'abc'",0,"Eso sería s[:3], sin invertir. El paso negativo invierte el sentido del recorrido."],
    ["'fedcba'",0,"Esa es la inversión completa (paso -1), pero aquí el paso es -2, que además de invertir, salta letras."]]},

{c:"Slicing", k:`t = (1, (2,3), (4,5))
print(t[1][0] + t[2][1])`, q:"¿Qué imprime el código?",
 o:[["7",1,"t[1][0] es 2 (primer valor de (2,3)) y t[2][1] es 5 (segundo valor de (4,5)). 2+5=7."],
    ["6",0,"Revisa los índices: t[2][1] es 5, no 4. t[2][0] sería 4, pero el código pide el índice [1]."],
    ["9",0,"9 sumaría 4+5, pero t[1][0] es 2, no 4 — ese valor pertenece a t[2], no a t[1]."],
    ["Error de tipos",0,"No hay error: ambas expresiones devuelven enteros, y sumar enteros es una operación válida."]]},

{c:"Slicing", k:`lista = [10,20,30,40,50,60]
print(lista[1:-1])`, q:"¿Qué imprime el código?",
 o:[["[20, 30, 40, 50]",1,"Desde el índice 1 hasta el penúltimo (-1 es exclusivo, así que corta antes del último elemento): quedan 20,30,40,50."],
    ["[10, 20, 30, 40, 50]",0,"Ese resultado ignora el inicio en 1; el primer elemento (10, índice 0) queda EXCLUIDO por el slice."],
    ["[20, 30, 40]",0,"Faltó el 50. El límite -1 excluye solo el ÚLTIMO elemento (60), pero 50 sí debe quedar incluido."],
    ["[30, 40]",0,"Eso recorta demasiado por ambos lados. El slice [1:-1] solo quita el primer y último elemento, no dos de cada lado."]]},

{c:"Slicing", k:`d = {'a':[1,2,3], 'b':[4,5,6]}
print(d['b'][1:])`, q:"¿Qué imprime el código?",
 o:[["[5, 6]",1,"d['b'] es [4,5,6]. El slice [1:] descarta el primer elemento (4) y deja el resto: [5,6]."],
    ["[4, 5, 6]",0,"Eso ignora el slice [1:], que elimina el primer elemento de la lista antes de mostrarla."],
    ["[5]",0,"Falta el 6. El slice [1:] sin límite superior toma TODO desde el índice 1 hasta el final, no solo un elemento."],
    ["Error, las claves de diccionario no se pueden slicear",0,"El diccionario no se está sliceando; se accede primero al VALOR con d['b'] (una lista), y las listas sí se pueden slicear."]]},

{c:"Slicing", k:`t = tuple(range(10))
print(t[2:8:3])`, q:"¿Qué imprime el código?",
 o:[["(2, 5)",1,"t es (0,1,2,...,9). Desde el índice 2 hasta antes del 8, saltando de 3 en 3: índices 2 y 5 → valores 2 y 5."],
    ["(2, 5, 8)",0,"El índice 8 queda EXCLUIDO porque es el límite superior del slice, no se incluye."],
    ["(3, 6)",0,"Esos son los índices siguientes al patrón, pero el recorrido empieza exactamente en el índice 2, no en el 3."],
    ["Error",0,"range(10) convertido a tupla con tuple() es perfectamente sliceable con inicio, fin y paso."]]},

// ===== COMPREHENSIONS (10) =====
{c:"Comprehensions", k:`print([x**2 for x in range(6) if x % 2 == 0])`, q:"¿Qué imprime el código?",
 o:[["[0, 4, 16]",1,"range(6) da 0..5. Solo se quedan los pares (0,2,4) y se elevan al cuadrado: 0, 4, 16."],
    ["[0, 1, 4, 9, 16, 25]",0,"Esa lista ignora el filtro 'if x % 2 == 0'; incluye TODOS los números, no solo los pares."],
    ["[1, 9, 25]",0,"Esos son los cuadrados de los impares, pero el filtro pide x % 2 == 0, que selecciona los PARES, no los impares."],
    ["[0, 4, 16, 36]",0,"36 correspondería a x=6, pero range(6) NO incluye el 6 (llega hasta el 5)."]]},

{c:"Comprehensions", k:`print({x: x**2 for x in range(5)})`, q:"¿Qué imprime el código?",
 o:[["{0: 0, 1: 1, 2: 4, 3: 9, 4: 16}",1,"Es un diccionario por comprehension: cada clave x se asocia a su cuadrado, para x de 0 a 4."],
    ["[0, 1, 4, 9, 16]",0,"Las llaves { } con 'clave: valor' generan un DICCIONARIO, no una lista — el resultado debe tener pares clave-valor."],
    ["{0: 0, 1: 1, 2: 4, 3: 9, 4: 16, 5: 25}",0,"range(5) llega solo hasta el 4; el 5 no está incluido en el rango."],
    ["Error de sintaxis",0,"{clave: valor for ... in ...} es la sintaxis válida y estándar para un diccionario por comprehension."]]},

{c:"Comprehensions", k:`nums = [1,2,3]
letras = ['a','b','c']
print({n: l for n, l in zip(nums, letras)})`, q:"¿Qué imprime el código?",
 o:[["{1: 'a', 2: 'b', 3: 'c'}",1,"zip empareja elemento a elemento ambas listas: (1,'a'),(2,'b'),(3,'c'), y la comprehension arma un diccionario con esos pares."],
    ["{'a': 1, 'b': 2, 'c': 3}",0,"Las claves y valores están invertidos respecto al código: 'n: l' pone primero el NÚMERO como clave, no la letra."],
    ["[(1, 'a'), (2, 'b'), (3, 'c')]",0,"zip() sí produce pares, pero como está envuelto en { } con 'clave: valor', el resultado es un DICCIONARIO, no una lista de tuplas."],
    ["Error, zip requiere listas del mismo tipo",0,"zip no exige que las listas contengan el mismo tipo de dato; solo empareja por posición, sin importar si son números o strings."]]},

{c:"Comprehensions", k:`palabras = ['sol','luna','mar']
print([p.upper() for p in palabras if len(p) > 3])`, q:"¿Qué imprime el código?",
 o:[["['LUNA']",1,"Solo 'luna' tiene más de 3 letras (longitud 4). 'sol' y 'mar' tienen 3 letras cada una y quedan excluidas por el filtro."],
    ["['SOL', 'LUNA', 'MAR']",0,"Eso ignora el filtro len(p) > 3. 'sol' y 'mar' miden exactamente 3, no más de 3, así que no pasan el filtro."],
    ["['LUNA', 'MAR']",0,"'mar' tiene longitud 3, no mayor a 3 — el filtro > 3 lo excluye igual que a 'sol'."],
    ["[]",0,"'luna' sí cumple la condición (longitud 4 > 3), así que la lista no queda vacía."]]},

{c:"Comprehensions", k:`matriz = [[1,2],[3,4],[5,6]]
print([n for fila in matriz for n in fila])`, q:"¿Qué imprime el código?",
 o:[["[1, 2, 3, 4, 5, 6]",1,"Es una comprehension anidada que 'aplana' la matriz: recorre cada fila y luego cada número dentro de la fila, en orden."],
    ["[[1, 2], [3, 4], [5, 6]]",0,"Eso sería solo 'fila for fila in matriz', sin el segundo for. Como hay un segundo bucle 'for n in fila', el resultado se aplana a números individuales."],
    ["[1, 3, 5]",0,"Esos serían solo los primeros elementos de cada fila, pero el comprehension recorre TODOS los números de cada fila, no solo el primero."],
    ["Error, no se puede anidar dos 'for' en una comprehension",0,"Sí se puede: 'for fila in matriz for n in fila' es sintaxis válida para aplanar listas anidadas."]]},

{c:"Comprehensions", k:`texto = "hola mundo"
print(len({c for c in texto if c != ' '}))`, q:"¿Qué imprime el código?",
 o:[["8",1,"Es un set comprehension: quita el espacio y elimina duplicados. Las letras únicas de 'holamundo' son h,o,l,a,m,u,n,d → 8 caracteres distintos (la 'o' se repite y cuenta una sola vez)."],
    ["9",0,"9 sería contando 'holamundo' letra por letra SIN quitar duplicados. Pero un set {} elimina automáticamente las repetidas, y la 'o' aparece dos veces."],
    ["10",0,"10 es la longitud del texto original 'hola mundo' contando el espacio. Aquí se excluye el espacio y además se eliminan duplicados."],
    ["Error, no se puede usar { } para crear un set con condición",0,"{expr for x in iterable if condición} es sintaxis válida para un set comprehension, igual que existe para listas y diccionarios."]]},

{c:"Comprehensions", k:`class Datos:
    def __init__(self, valores):
        self.valores = valores
    def pares(self):
        return [v for v in self.valores if v % 2 == 0]

d = Datos([1,2,3,4,5,6])
print(d.pares())`, q:"¿Qué imprime el código?",
 o:[["[2, 4, 6]",1,"El método filtra self.valores quedándose solo con los números pares: 2, 4 y 6."],
    ["[1, 3, 5]",0,"Esos son los impares, pero la condición 'v % 2 == 0' selecciona los que SÍ son divisibles entre 2 (los pares)."],
    ["[1, 2, 3, 4, 5, 6]",0,"Eso ignora el filtro 'if v % 2 == 0' por completo; solo deben quedar los que cumplen la condición."],
    ["Error, self.valores no está definido",0,"self.valores SÍ se define en __init__ al recibir 'valores' como parámetro y guardarlo como atributo de instancia."]]},

{c:"Comprehensions", k:`original = {'a':1, 'b':2, 'c':3}
inv = {v: k for k, v in original.items()}
print(inv)`, q:"¿Qué imprime el código?",
 o:[["{1: 'a', 2: 'b', 3: 'c'}",1,"El comprehension invierte cada par: ahora el VALOR original (1,2,3) pasa a ser clave, y la clave original (a,b,c) pasa a ser valor."],
    ["{'a': 1, 'b': 2, 'c': 3}",0,"Ese es el diccionario ORIGINAL sin invertir. El código explícitamente pone 'v: k' (valor primero) para intercambiar los roles."],
    ["[1, 2, 3]",0,"El resultado sigue siendo un diccionario (por las llaves { } con formato clave:valor), no una lista simple de valores."],
    ["Error, los valores no se pueden usar como claves",0,"En este caso los valores (1,2,3) son enteros únicos, y los enteros son perfectamente válidos como claves de diccionario."]]},

{c:"Comprehensions", k:`lista = [1,-2,3,-4,5]
print([abs(x) for x in lista if x < 0])`, q:"¿Qué imprime el código?",
 o:[["[2, 4]",1,"El filtro 'if x < 0' solo deja pasar los negativos (-2 y -4), y abs() los convierte a su valor absoluto positivo."],
    ["[1, 2, 3, 4, 5]",0,"Eso ignora el filtro 'if x < 0'; solo los números NEGATIVOS de la lista original deben procesarse."],
    ["[-2, -4]",0,"abs() convierte cada número a su valor absoluto (siempre positivo), así que el resultado no debería llevar el signo negativo."],
    ["[1, 3, 5]",0,"Esos son los positivos de la lista original, pero el filtro selecciona los NEGATIVOS (x < 0), no los positivos."]]},

{c:"Comprehensions", k:`class Filtro:
    def __init__(self, texto):
        self.texto = texto
    def vocales(self):
        return {i: c for i, c in enumerate(self.texto) if c in 'aeiou'}

f = Filtro("clase")
print(f.vocales())`, q:"¿Qué imprime el código?",
 o:[["{2: 'a', 4: 'e'}",1,"'clase' tiene índices: c(0) l(1) a(2) s(3) e(4). Solo 'a' e 'e' son vocales, y quedan en el diccionario con su índice original."],
    ["{0: 'c', 1: 'l', 2: 'a', 3: 's', 4: 'e'}",0,"Eso incluye TODAS las letras, ignorando el filtro 'if c in \\'aeiou\\'' que debería dejar pasar solo las vocales."],
    ["{'a': 2, 'e': 4}",0,"Las claves y valores están invertidos: el código pone 'i: c' (índice primero), no 'c: i'."],
    ["{0: 'a', 1: 'e'}",0,"Los índices están mal — enumerate() conserva la posición ORIGINAL en el string ('a' está en el índice 2, no en el 0)."]]},

// ===== UML / RELACIONES (10) =====
{c:"UML", k:`class Motor:
    def __init__(self, hp):
        self.hp = hp

class Auto:
    def __init__(self):
        self.motor = Motor(150)   # el Auto crea su propio Motor internamente`, q:"¿Qué relación UML existe entre Auto y Motor?",
 o:[["Composición",1,"Auto CREA el Motor dentro de su propio __init__. El Motor no existe fuera del Auto ni se comparte con otros objetos: si el Auto se destruye, su Motor también. Eso es composición (rombo relleno)."],
    ["Agregación",0,"Sería agregación si el Motor se creara AFUERA y se le pasara al Auto como parámetro. Aquí el Auto lo crea internamente, lo que indica una relación más fuerte: composición."],
    ["Herencia",0,"No hay herencia porque Auto NO extiende de Motor (no hay 'class Auto(Motor)'). Auto simplemente contiene un objeto Motor como atributo."],
    ["Dependencia",0,"La dependencia es una relación débil y temporal (se usa dentro de un método y se descarta). Aquí el Motor se guarda como atributo permanente (self.motor), lo cual es más fuerte que una dependencia."]]},

{c:"UML", k:`class Motor:
    def __init__(self, hp):
        self.hp = hp

class Auto:
    def __init__(self, motor):
        self.motor = motor   # el motor se crea afuera y se pasa como parámetro`, q:"¿Qué relación UML existe entre Auto y Motor?",
 o:[["Agregación",1,"El Motor se crea de forma independiente (afuera) y solo se le 'asigna' al Auto. El Motor puede seguir existiendo aunque el Auto se destruya. Eso es agregación (rombo hueco)."],
    ["Composición",0,"Sería composición si el Auto creara el Motor internamente. Aquí el motor llega como parámetro ya creado desde afuera, lo cual es una relación más débil: agregación."],
    ["Realización de interfaz",0,"Eso aplica cuando una clase implementa los métodos vacíos de una interfaz. Aquí no hay ninguna interfaz ni métodos abstractos involucrados."],
    ["Ninguna, son clases independientes",0,"Sí hay relación: Auto guarda una referencia al Motor como atributo (self.motor), así que existe una asociación de tipo agregación."]]},

{c:"UML", k:`class Formateador:
    def aplicar(self, datos):
        return datos.upper()

class Reporte:
    def generar(self, datos):
        formateador = Formateador()   # se crea y se usa SOLO dentro del método, no se guarda
        return formateador.aplicar(datos)`, q:"¿Qué relación UML existe entre Reporte y Formateador?",
 o:[["Dependencia",1,"Formateador se crea y se usa únicamente DENTRO de un método, como una variable local — no se guarda como atributo de instancia (self.algo). Esa relación temporal y débil es dependencia (flecha punteada)."],
    ["Composición",0,"Composición implicaría que Formateador es un atributo permanente del objeto Reporte (self.formateador). Aquí solo se usa de forma temporal dentro de un método."],
    ["Herencia",0,"No hay herencia; Reporte no extiende de Formateador, solo lo usa puntualmente dentro de generar()."],
    ["Agregación",0,"Agregación también implica guardar una referencia como atributo. Como Formateador es solo una variable local que desaparece al terminar el método, la relación correcta es dependencia."]]},

{c:"UML", k:`class Persona:
    def __init__(self, nombre):
        self.nombre = nombre

class Estudiante(Persona):
    def __init__(self, nombre, carrera):
        super().__init__(nombre)
        self.carrera = carrera`, q:"¿Qué relación UML existe entre Persona y Estudiante?",
 o:[["Herencia (generalización)",1,"Estudiante extiende directamente de Persona ('class Estudiante(Persona)') y reutiliza su constructor con super(). Es el ejemplo clásico de herencia: Estudiante ES-UN tipo de Persona."],
    ["Composición",0,"Composición es cuando una clase CONTIENE un objeto de otra como atributo. Aquí Estudiante no contiene un objeto Persona, sino que ES una Persona (relación de tipo, no de contenido)."],
    ["Dependencia",0,"La dependencia es una relación débil de uso puntual. Aquí la relación es estructural y permanente vía herencia directa, mucho más fuerte."],
    ["Agregación",0,"Agregación aplica quando una clase tiene una referencia a un objeto de otra. Aquí no hay un atributo tipo Persona; hay herencia directa de la clase."]]},

{c:"UML", k:`from abc import ABC, abstractmethod
class Pago(ABC):
    def __init__(self, monto):
        self.monto = monto
    def resumen(self):
        return f"Monto: {self.monto}"
    @abstractmethod
    def procesar(self):
        pass

class PagoTarjeta(Pago):
    def procesar(self):
        print("Procesando con tarjeta")`, q:"¿Qué estereotipo UML corresponde a la clase Pago?",
 o:[["<<abstract>>",1,"Pago mezcla un método CON lógica (resumen) y un método abstracto sin implementar (procesar). Esa combinación —no todos vacíos— es el patrón de una clase abstracta, no una interfaz pura."],
    ["<<interfaz>>",0,"Una interfaz exige que TODOS los métodos estén vacíos. Aquí 'resumen()' sí tiene código funcional, así que no es una interfaz pura sino una clase abstracta."],
    ["Clase concreta normal",0,"No es concreta porque tiene un método marcado @abstractmethod sin implementación — eso obliga a que las subclases lo completen, lo cual es el sello de una clase abstracta."],
    ["Clase estática",0,"El estereotipo 'clase estática' no aplica aquí; Pago hereda de ABC y define un método abstracto, lo que la marca como <<abstract>>."]]},

{c:"UML", k:`from abc import ABC, abstractmethod
class Volador(ABC):
    @abstractmethod
    def volar(self):
        pass
    @abstractmethod
    def aterrizar(self):
        pass

class Avion(Volador):
    def volar(self):
        print("volando")
    def aterrizar(self):
        print("aterrizando")`, q:"¿Qué relación UML existe entre Avion y Volador?",
 o:[["Realización de interfaz",1,"TODOS los métodos de Volador están vacíos (@abstractmethod + pass, sin ninguna lógica propia) — eso lo convierte en <<interfaz>>. Cuando una clase concreta implementa una interfaz, la relación se llama 'realización', representada con flecha punteada y triángulo hueco."],
    ["Herencia (generalización)",0,"Sería herencia normal si Volador tuviera algún método con lógica propia. Como TODOS sus métodos están vacíos, es una interfaz pura, y a eso corresponde 'realización', no herencia."],
    ["Composición",0,"Composición implica que Avion contiene un objeto Volador como atributo. Aquí Avion EXTIENDE de Volador (herencia de una interfaz), no lo contiene."],
    ["Dependencia",0,"La dependencia es una relación débil y temporal de uso. Aquí hay una relación estructural permanente (herencia de una interfaz), mucho más fuerte."]]},

{c:"UML", k:`class Biblioteca:
    def __init__(self):
        self.libros = []
    def agregar(self, libro):
        self.libros.append(libro)   # los libros se crean afuera y solo se agregan a la lista`, q:"¿Qué relación UML existe entre Biblioteca y los objetos Libro que agrega?",
 o:[["Agregación",1,"Los Libro se crean de forma independiente afuera de Biblioteca y solo se agregan a una lista interna. Pueden seguir existiendo aunque la Biblioteca desaparezca — esa referencia débil es agregación."],
    ["Composición",0,"Sería composición si Biblioteca creara los Libro internamente en su constructor. Aquí solo los recibe y almacena, lo cual es una relación más débil (agregación)."],
    ["Herencia",0,"No hay herencia porque Biblioteca no extiende de Libro; simplemente mantiene una lista de referencias a objetos Libro."],
    ["Realización de interfaz",0,"No hay ninguna interfaz ni método abstracto involucrado en este ejemplo, así que 'realización' no aplica."]]},

{c:"UML", k:`class Habitacion:
    def __init__(self, nombre):
        self.nombre = nombre

class Casa:
    def __init__(self):
        self.habitaciones = [Habitacion("Sala"), Habitacion("Cocina"), Habitacion("Dormitorio")]`, q:"¿Qué relación UML existe entre Casa y Habitacion?",
 o:[["Composición",1,"Casa crea las Habitacion directamente dentro de su propio __init__. Las habitaciones no tienen sentido ni existencia fuera de esa Casa específica — relación fuerte de composición."],
    ["Agregación",0,"Sería agregación si las Habitacion se crearan afuera y se pasaran como parámetro. Aquí Casa las instancia ella misma en su constructor, lo cual indica composición."],
    ["Dependencia",0,"La dependencia es temporal (variable local en un método). Aquí las Habitacion se guardan permanentemente como atributo de instancia (self.habitaciones)."],
    ["Herencia",0,"No hay 'class Casa(Habitacion)' ni extensión de clase; Casa simplemente contiene objetos Habitacion como atributo."]]},

{c:"UML", k:`class ServicioEmail:
    def enviar(self, destinatario, mensaje):
        print(f"Enviado a {destinatario}")

class Usuario:
    def __init__(self, nombre):
        self.nombre = nombre
    def notificar(self, mensaje):
        servicio = ServicioEmail()
        servicio.enviar(self.nombre, mensaje)`, q:"¿Qué relación UML existe entre Usuario y ServicioEmail?",
 o:[["Dependencia",1,"ServicioEmail se crea como variable LOCAL dentro del método notificar() y se descarta después; nunca se guarda como atributo del objeto Usuario. Ese uso puntual y temporal es dependencia."],
    ["Composición",0,"Composición requiere que el objeto se guarde como atributo permanente (self.servicio). Aquí es solo una variable local dentro de un método, relación más débil: dependencia."],
    ["Herencia",0,"No hay herencia porque Usuario no extiende de ServicioEmail; solo lo utiliza puntualmente dentro de un método."],
    ["Agregación",0,"Agregación también implica guardar una referencia como atributo de instancia. Como aquí no se guarda (solo se usa y se descarta), la relación correcta es dependencia."]]},

{c:"UML", k:`class Figura:
    def area(self):
        pass

class Circulo(Figura):
    def __init__(self, r):
        self.r = r
    def area(self):
        return 3.14 * self.r ** 2`, q:"¿Qué estereotipo UML corresponde a la clase Figura?",
 o:[["<<interfaz>>",1,"Figura tiene un único método, y ese método está completamente vacío (solo 'pass', sin lógica). Cuando TODOS los métodos de una clase están vacíos, se clasifica como interfaz pura."],
    ["<<abstract>>",0,"Sería abstracta si tuviera una MEZCLA de métodos con lógica y métodos vacíos. Aquí el único método que existe está vacío, así que es interfaz pura, no una mezcla."],
    ["Clase concreta",0,"No es concreta porque su único método no tiene ninguna implementación real (solo 'pass'); eso la marca como interfaz."],
    ["Clase estática",0,"El estereotipo 'estática' no aplica aquí. El patrón de un método vacío en la clase base corresponde a <<interfaz>>."]]},

// ===== ENCAPSULACIÓN / ATRIBUTOS (10) =====
{c:"Encapsulación", k:`class Cuenta:
    banco = "Pichincha"
    def __init__(self, saldo):
        self.__saldo = saldo
        self._titular = "Sin asignar"`, q:"¿Cómo se clasifican self.__saldo y banco respectivamente?",
 o:[["Atributo privado de instancia / atributo de clase",1,"__saldo lleva doble guion bajo (name mangling) y se define con self dentro de __init__ → privado de instancia. banco está en el cuerpo de la clase, fuera de cualquier método → atributo de clase, compartido por todos los objetos."],
    ["Atributo protegido / atributo de instancia",0,"Un solo guion bajo (_titular) es 'protegido'; DOBLE guion bajo (__saldo) es 'privado', una convención más estricta. Además banco no usa self, así que es de clase, no de instancia."],
    ["Atributo de clase / atributo privado",0,"Están invertidos: __saldo se define con self dentro de __init__ (instancia), mientras que banco está fuera de cualquier método, en el cuerpo de la clase (atributo de clase)."],
    ["Atributo público / método de clase",0,"__saldo con doble guion bajo NO es público, es privado. Y banco es un valor simple, no un método — es un atributo de clase."]]},

{c:"Encapsulación", k:`class Producto:
    def __init__(self, precio):
        self.__precio = precio

p = Producto(100)
print(p.__precio)`, q:"¿Qué ocurre al ejecutar la última línea?",
 o:[["AttributeError: el atributo no existe con ese nombre desde fuera",1,"Python aplica 'name mangling' a los atributos con doble guion bajo: internamente se renombra a _Producto__precio. Acceder como p.__precio desde afuera de la clase no lo encuentra tal cual."],
    ["Imprime 100 sin problema",0,"Los atributos privados (doble guion bajo) NO son accesibles directamente desde fuera de la clase con ese nombre exacto; Python los oculta mediante name mangling."],
    ["Imprime None",0,"No es None: el atributo con ese nombre exacto simplemente no existe fuera de la clase, así que Python lanza un error, no devuelve None."],
    ["Imprime 100 pero genera una advertencia (warning)",0,"Python no da un warning silencioso aquí — directamente lanza un AttributeError porque el nombre fue mangled internamente a _Producto__precio."]]},

{c:"Encapsulación", k:`class Contador:
    total = 0
    def __init__(self):
        Contador.total += 1

a = Contador()
b = Contador()
c = Contador()
print(Contador.total)`, q:"¿Qué imprime el código?",
 o:[["3",1,"'total' es un atributo de CLASE, compartido por todos los objetos. Cada vez que se crea una instancia, Contador.total += 1 lo incrementa globalmente. Con 3 instancias creadas, total llega a 3."],
    ["0",0,"El valor SÍ cambia: cada __init__ ejecuta 'Contador.total += 1', y como se crearon 3 instancias, el contador se incrementó 3 veces."],
    ["1",0,"No es 1 porque el atributo es de CLASE, no de instancia — se acumula entre TODAS las instancias creadas, no se resetea con cada objeto nuevo."],
    ["Error, no se puede modificar un atributo de clase desde __init__",0,"Sí se puede: 'Contador.total += 1' es una forma válida de modificar un atributo de clase compartido, y es justamente el patrón usado para contar instancias."]]},

{c:"Encapsulación", k:`class Carrito:
    def __init__(self):
        self.items = []

c1 = Carrito()
c2 = Carrito()
c1.items.append("manzana")
print(c2.items)`, q:"¿Qué imprime el código?",
 o:[["[]",1,"self.items = [] se crea DENTRO de __init__, así que cada instancia tiene su PROPIA lista independiente. Modificar c1.items no afecta a c2.items."],
    ["['manzana']",0,"Eso pasaría solo si 'items' fuera un atributo de CLASE compartido (definido fuera de __init__). Aquí se crea dentro de __init__ con self, por lo que cada objeto tiene su lista separada."],
    ["Error, c2 no tiene el atributo items",0,"c2 sí tiene 'items' porque __init__ se ejecuta para CADA instancia nueva, creando su propia lista vacía independiente."],
    ["None",0,"self.items se inicializa explícitamente como una lista vacía [], nunca queda en None."]]},

{c:"Encapsulación", k:`class Carrito:
    items = []   # definido fuera de __init__, en el cuerpo de la clase
    def __init__(self):
        pass

c1 = Carrito()
c2 = Carrito()
c1.items.append("manzana")
print(c2.items)`, q:"¿Qué imprime el código? (compara con el ejemplo anterior)",
 o:[["['manzana']",1,"Aquí 'items' es un atributo de CLASE (fuera de __init__), compartido por TODAS las instancias. Modificar c1.items en realidad modifica la misma lista que usa c2 — un error común y peligroso con listas mutables como atributo de clase."],
    ["[]",0,"Eso sería cierto si 'items' se definiera dentro de __init__ con self (como en el ejemplo anterior). Aquí está en el cuerpo de la clase, así que es UNA sola lista compartida por todos los objetos."],
    ["Error de sincronización entre instancias",0,"No hay ningún error — el comportamiento es válido en Python, aunque suele ser un bug no intencional: todas las instancias comparten la misma lista mutable."],
    ["['manzana'] solo en c1, y [] en c2",0,"Como es un atributo de CLASE (una sola lista en memoria compartida por todos los objetos), agregar un ítem desde c1 también se refleja al leer c2.items."]]},

{c:"Encapsulación", k:`class Empleado:
    def __init__(self, nombre, sueldo):
        self._nombre = nombre
        self.__sueldo = sueldo
    def get_sueldo(self):
        return self.__sueldo
    def set_sueldo(self, nuevo):
        if nuevo > 0:
            self.__sueldo = nuevo`, q:"¿Por qué se usan get_sueldo() y set_sueldo() en vez de acceder directo a __sueldo?",
 o:[["Porque __sueldo es privado y además set_sueldo valida que el nuevo valor sea positivo antes de asignarlo",1,"Encapsular con doble guion bajo impide el acceso directo desde fuera, y usar métodos (getter/setter) permite controlar y VALIDAR los cambios — por ejemplo, evitar que el sueldo se ponga en negativo."],
    ["Porque en Python los atributos privados no pueden leerse de ninguna forma",0,"Sí se pueden leer, pero de forma controlada — para eso existe get_sueldo(), que expone el valor sin dar acceso directo ni sin validación al atributo interno."],
    ["Porque _nombre y __sueldo son lo mismo, solo cambia el estilo",0,"NO son lo mismo: un guion bajo (_nombre) es una convención de 'protegido' (aviso, pero accesible), mientras que doble guion bajo (__sueldo) activa name mangling real y es más restrictivo."],
    ["Porque Python obliga a usar getters y setters siempre",0,"Python no obliga a usar getters/setters como Java; es una buena práctica quando se necesita VALIDACIÓN o control, no una regla del lenguaje."]]},

{c:"Encapsulación", k:`class Circulo:
    def __init__(self, radio):
        self.radio = radio
    @property
    def area(self):
        return 3.14 * self.radio ** 2

c = Circulo(5)
print(c.area)`, q:"¿Por qué se puede escribir c.area sin paréntesis, si area es un método?",
 o:[["Porque el decorador @property convierte el método en un atributo calculado, accesible sin ()",1,"@property permite llamar a un método COMO SI fuera un atributo normal (sin paréntesis). Es útil para valores que se calculan dinámicamente pero deben 'sentirse' como atributos simples."],
    ["Porque todos los métodos en Python se pueden llamar sin paréntesis",0,"No es una regla general — sin el decorador @property, escribir c.area sin () devolvería la referencia al método, no su resultado. El decorador es justamente lo que habilita ese comportamiento especial."],
    ["Es un error, debería escribirse c.area()",0,"No es un error: con @property, usar paréntesis (c.area()) causaría un TypeError, porque Python ya trata 'area' como un atributo, no como una función invocable."],
    ["Porque area no recibe parámetros",0,"No tiene que ver con la cantidad de parámetros — un método normal sin parámetros adicionales igual necesitaría paréntesis para ejecutarse; @property es lo que elimina esa necesidad."]]},

{c:"Encapsulación", k:`class Calculadora:
    @staticmethod
    def sumar(a, b):
        return a + b
    @classmethod
    def nombre_clase(cls):
        return cls.__name__

print(Calculadora.sumar(2,3))
print(Calculadora.nombre_clase())`, q:"¿Qué diferencia principal hay entre @staticmethod y @classmethod en este código?",
 o:[["staticmethod no recibe ni self ni cls (es una función normal dentro de la clase); classmethod recibe cls y puede acceder a la clase misma",1,"sumar() no necesita saber nada sobre la clase ni la instancia, solo opera con sus parámetros — por eso es @staticmethod. nombre_clase() sí necesita referirse a la CLASE (cls.__name__), por eso es @classmethod."],
    ["Son exactamente lo mismo, solo cambia el nombre del decorador",0,"No son iguales: @classmethod recibe automáticamente 'cls' (la clase) como primer parámetro; @staticmethod no recibe ningún parámetro automático — son mecanismos distintos."],
    ["classmethod solo funciona con instancias creadas, staticmethod no",0,"Ambos se pueden llamar directamente desde la CLASE sin crear una instancia, como se ve en el código (Calculadora.sumar(...) y Calculadora.nombre_clase()) — ninguno requiere una instancia previa."],
    ["staticmethod puede modificar atributos de clase y classmethod no",0,"Es al revés en la práctica: @classmethod recibe 'cls' y puede acceder/modificar atributos de la CLASE fácilmente; @staticmethod no tiene ninguna referencia automática a la clase."]]},

{c:"Encapsulación", k:`class Sensor:
    def __init__(self, valor):
        self._valor = valor   # un solo guion bajo

s = Sensor(25)
print(s._valor)`, q:"¿Qué ocurre al ejecutar la última línea?",
 o:[["Imprime 25 sin ningún error",1,"Un solo guion bajo (_valor) es solo una CONVENCIÓN que indica 'uso interno, evita tocarlo desde afuera' — pero Python NO lo bloquea técnicamente. Se puede acceder sin problema, a diferencia del doble guion bajo."],
    ["Lanza AttributeError como con doble guion bajo",0,"El bloqueo técnico (name mangling) solo ocurre con DOBLE guion bajo (__valor). Un solo guion bajo es apenas una señal de 'protegido', accesible sin restricciones reales."],
    ["Imprime None porque _valor es privado",0,"No hay ningún mecanismo que oculte _valor con un solo guion bajo; se accede directamente y se imprime su valor real, 25."],
    ["Solo funciona si se llama desde dentro de la clase",0,"Un solo guion bajo no restringe el acceso desde fuera; es una convención de estilo para otros programadores, no una regla que Python haga cumplir."]]},

{c:"Encapsulación", k:`class Vehiculo:
    ruedas = 4
    def __init__(self, marca):
        self.marca = marca

v1 = Vehiculo("Toyota")
v1.ruedas = 6
print(v1.ruedas, Vehiculo.ruedas)`, q:"¿Qué imprime el código?",
 o:[["6 4",1,"Al hacer 'v1.ruedas = 6', Python NO modifica el atributo de clase compartido — crea un atributo de INSTANCIA nuevo solo para v1, que 'tapa' al de clase únicamente para ese objeto. El atributo de clase original (4) queda intacto."],
    ["6 6",0,"El atributo de CLASE no cambia con esta asignación. v1.ruedas = 6 crea un atributo nuevo específico de la instancia v1, sin tocar Vehiculo.ruedas."],
    ["4 4",0,"v1.ruedas SÍ cambia a 6 porque la asignación directa crea un atributo de instancia que sobrescribe (para v1) el valor heredado de la clase."],
    ["Error, no se puede sobrescribir un atributo de clase desde una instancia",0,"Sí se puede: asignar v1.ruedas = 6 es válido y común en Python; simplemente crea un atributo de instancia nuevo sin afectar al de la clase."]]},

// ===== ORM DJANGO (15) =====
{c:"ORM", k:`class Pedido(models.Model):
    fecha = models.DateField()
    total = models.DecimalField(max_digits=10, decimal_places=2)

# Obtener pedidos entre el 1 y 31 de marzo de 2026`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Pedido.objects.filter(fecha__range=[date(2026,3,1), date(2026,3,31)])",1,"__range=[a, b] es el filtro correcto de Django para rangos continuos (inclusive en ambos extremos), ya sea de fechas o números."],
    ["Pedido.objects.filter(fecha__between=['2026-03-01','2026-03-31'])",0,"__between no existe como lookup en Django ORM. El lookup correcto para rangos es __range."],
    ["Pedido.objects.filter(fecha__in=['2026-03-01','2026-03-31'])",0,"__in busca coincidencias EXACTAS con esa lista de dos fechas puntuales, no un rango continuo entre ambas — dejaría fuera todas las fechas intermedias."],
    ["Pedido.objects.filter(fecha >= '2026-03-01' and fecha <= '2026-03-31')",0,"Esa sintaxis de comparación directa con 'and' no es válida dentro de filter(); Django requiere lookups como __gte y __lte, o mejor aún, __range."]]},

{c:"ORM", k:`class Autor(models.Model):
    nombre = models.CharField(max_length=100)
class Libro(models.Model):
    autor = models.ForeignKey(Autor, on_delete=models.CASCADE, related_name='libros')
    precio = models.DecimalField(max_digits=8, decimal_places=2)

# Por cada autor, cuántos libros tiene`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Autor.objects.annotate(total_libros=Count('libros'))",1,"'Por cada autor' pide un resultado POR FILA (uno por cada Autor, con su propio conteo). Eso es exactamente lo que hace annotate(): agrega un campo calculado a cada registro del queryset."],
    ["Autor.objects.aggregate(total=Count('libros'))",0,"aggregate() colapsa TODO el queryset en un solo número global (el total de libros de todos los autores juntos), no un conteo separado por cada autor."],
    ["Libro.objects.aggregate(total=Count('autor'))",0,"Esto también da un solo número global, y además parte desde Libro en vez de Autor, perdiendo la agrupación 'por autor' que pide el enunciado."],
    ["Autor.objects.filter(libros__count__gt=0)",0,"'__count' no es un lookup válido de Django para contar relaciones dentro de filter(); para contar relaciones se necesita annotate() con Count()."]]},

{c:"ORM", k:`class Venta(models.Model):
    monto = models.DecimalField(max_digits=10, decimal_places=2)

# El promedio de TODAS las ventas (un solo número)`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Venta.objects.aggregate(promedio=Avg('monto'))",1,"'Un solo número' para todo el queryset es el caso típico de aggregate(): colapsa todos los registros en un único resultado, en este caso el promedio."],
    ["Venta.objects.annotate(promedio=Avg('monto'))",0,"annotate() calcularía un valor POR CADA fila del queryset, lo cual no tiene sentido aquí porque se pide un solo promedio general, no uno por venta."],
    ["Venta.objects.avg('monto')",0,"No existe un método .avg() directo en el manager de Django; el promedio se calcula con la función Avg() dentro de aggregate()."],
    ["Venta.objects.values('monto').annotate(Avg('monto'))",0,"Esto seguiría dando un resultado por cada fila (agrupado por valor de monto), no el promedio único de todas las ventas que pide el enunciado."]]},

{c:"ORM", k:`class Producto(models.Model):
    nombre = models.CharField(max_length=100)
    stock = models.IntegerField()
    categoria = models.CharField(max_length=50)

# Productos que NO son de la categoría 'ropa'`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Producto.objects.exclude(categoria='ropa')",1,"exclude() es el método diseñado justamente para invertir la condición: devuelve todos los registros que NO cumplen el filtro indicado."],
    ["Producto.objects.filter(categoria != 'ropa')",0,"La comparación con != no es una sintaxis válida dentro de filter(); Django usa lookups como __ne (que ni siquiera existe por defecto) o, más simple, el método exclude()."],
    ["Producto.objects.filter(categoria__not='ropa')",0,"__not no es un lookup válido en Django ORM. Para negar una condición se usa el método exclude(), no un lookup con ese nombre."],
    ["Producto.objects.filter(categoria='ropa').invert()",0,"El método .invert() no existe en los QuerySets de Django. La forma correcta de negar un filtro es usando exclude()."]]},

{c:"ORM", k:`class Cliente(models.Model):
    nombre = models.CharField(max_length=100)
class Pedido(models.Model):
    cliente = models.ForeignKey(Cliente, on_delete=models.CASCADE)
    monto = models.DecimalField(max_digits=10, decimal_places=2)

# Pedidos cuyo cliente se llama 'Ana' (filtrando a través de la relación)`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Pedido.objects.filter(cliente__nombre='Ana')",1,"El doble guion bajo permite 'atravesar' la relación ForeignKey: cliente__nombre filtra pedidos según un campo del modelo relacionado Cliente."],
    ["Pedido.objects.filter(cliente.nombre='Ana')",0,"La notación con punto (cliente.nombre) es sintaxis de Python normal, no de Django ORM. Para atravesar relaciones dentro de filter() se usa doble guion bajo, no un punto."],
    ["Pedido.objects.filter(Cliente__nombre='Ana')",0,"El nombre del campo debe coincidir con el atributo del modelo tal como se definió ('cliente' en minúscula), no con el nombre de la clase relacionada ('Cliente')."],
    ["Cliente.objects.filter(pedido__nombre='Ana')",0,"Esto busca mal: 'nombre' es un campo de Cliente, no de Pedido, y además la consulta debería partir desde Pedido para obtener pedidos, no desde Cliente."]]},

{c:"ORM", k:`class Producto(models.Model):
    nombre = models.CharField(max_length=100)
    precio = models.DecimalField(max_digits=8, decimal_places=2)

# Productos con precio mayor a 50, ordenados del más caro al más barato`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Producto.objects.filter(precio__gt=50).order_by('-precio')",1,"__gt filtra 'mayor que' 50. El guion antes de '-precio' en order_by invierte el orden a DESCENDENTE (del más caro al más barato)."],
    ["Producto.objects.filter(precio__gt=50).order_by('precio')",0,"Sin el guion, order_by('precio') ordena de forma ASCENDENTE (del más barato al más caro) — el orden pedido es el inverso."],
    ["Producto.objects.filter(precio__greater=50).order_by('-precio')",0,"__greater no es un lookup válido de Django. El lookup correcto para 'mayor que' es __gt."],
    ["Producto.objects.filter(precio > 50).order_by('-precio')",0,"La comparación directa con '>' dentro de filter() no es sintaxis válida de Django ORM; se debe usar el lookup __gt."]]},

{c:"ORM", k:`class Proyecto(models.Model):
    nombre = models.CharField(max_length=150)
    estado = models.CharField(max_length=20, choices=[('activo','Activo'),('pausado','Pausado'),('completado','Completado')])

# Proyectos con estado 'activo' o 'completado'`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Proyecto.objects.filter(estado__in=['activo','completado'])",1,"__in es exactamente para esto: coincidencia con CUALQUIERA de los valores de una lista. Aquí se listan los dos estados válidos."],
    ["Proyecto.objects.filter(estado='activo' and estado='completado')",0,"Esa condición con 'and' de Python nunca sería verdadera para ningún registro (un campo no puede valer dos cosas a la vez); además no es la sintaxis que usa Django."],
    ["Proyecto.objects.filter(estado__contains=['activo','completado'])",0,"__contains se usa para verificar si un STRING contiene una subcadena, no para comparar contra una lista de valores exactos — para eso está __in."],
    ["Proyecto.objects.filter(estado='activo').filter(estado='completado')",0,"Encadenar dos filter() con condiciones distintas sobre el MISMO campo se traduce en un AND — pediría que estado fuera 'activo' Y 'completado' al mismo tiempo, algo imposible."]]},

{c:"ORM", k:`from django.db.models import Q
class Cliente(models.Model):
    nombre = models.CharField(max_length=100)
    ciudad = models.CharField(max_length=100)

# Clientes de 'Quito' O cuyo nombre contenga 'Ana'`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Cliente.objects.filter(Q(ciudad='Quito') | Q(nombre__icontains='Ana'))",1,"Para combinar condiciones con lógica OR en Django se necesitan objetos Q(), unidos con el operador |. filter() con comas normales siempre combina condiciones con AND, no OR."],
    ["Cliente.objects.filter(ciudad='Quito', nombre__icontains='Ana')",0,"Separar condiciones por comas dentro de filter() las combina con AND (ambas deben cumplirse), no con OR como pide el enunciado."],
    ["Cliente.objects.filter(ciudad='Quito' or nombre__icontains='Ana')",0,"El operador 'or' de Python no funciona así dentro de filter(); Django necesita objetos Q() combinados con el operador | para lograr una condición OR real en SQL."],
    ["Cliente.objects.filter(ciudad='Quito').union(nombre__icontains='Ana')",0,".union() combina dos QuerySets completos ya evaluados, no es la forma de combinar dos condiciones OR dentro de un mismo filtro."]]},

{c:"ORM", k:`class Estudiante(models.Model):
    nombre = models.CharField(max_length=100)

class Calificacion(models.Model):
    estudiante = models.ForeignKey(Estudiante, on_delete=models.CASCADE, related_name='calificaciones')
    valor = models.DecimalField(max_digits=3, decimal_places=2)

est = Estudiante.objects.get(pk=1)`, q:"¿Cómo se obtienen todas las calificaciones de ese estudiante usando related_name?",
 o:[["est.calificaciones.all()",1,"related_name='calificaciones' define el nombre del acceso INVERSO desde Estudiante hacia sus Calificacion relacionadas. Se usa como est.calificaciones.all()."],
    ["est.calificacion_set.all()",0,"El _set automático (calificacion_set) solo se usa cuando NO se definió un related_name explícito. Aquí sí se definió 'calificaciones', así que ese es el nombre que hay que usar."],
    ["Calificacion.objects.get(estudiante=est)",0,".get() espera un ÚNICO resultado y lanzaría error si el estudiante tiene más de una calificación. Para obtener TODAS se necesita filter() o el acceso inverso con related_name."],
    ["est.Calificacion.all()",0,"No se accede con el nombre de la CLASE (Calificacion) desde la instancia; se usa el related_name definido en el ForeignKey, en este caso 'calificaciones'."]]},

{c:"ORM", k:`class Pedido(models.Model):
    cliente = models.ForeignKey('Cliente', on_delete=models.CASCADE)
    monto = models.DecimalField(max_digits=10, decimal_places=2)

for pedido in Pedido.objects.all():
    print(pedido.cliente.nombre)`, q:"¿Qué problema de rendimiento tiene este código y cómo se soluciona?",
 o:[["Hace una consulta extra a la BD por cada pedido (problema N+1); se soluciona con select_related('cliente')",1,"Cada vez que se accede a pedido.cliente dentro del bucle, Django hace una consulta NUEVA a la base de datos. select_related() precarga esa relación en una sola consulta JOIN, evitando el problema N+1."],
    ["No hay ningún problema, Django siempre optimiza automáticamente las consultas",0,"Django NO optimiza automáticamente el acceso a relaciones dentro de un bucle; sin select_related(), cada pedido.cliente dispara una consulta SQL adicional."],
    ["El problema es que falta paginate_by en el modelo",0,"paginate_by es una opción de las vistas basadas en clase para paginar resultados en templates, no tiene relación con optimizar consultas a relaciones ForeignKey."],
    ["Se soluciona agregando related_name al ForeignKey",0,"related_name solo define el nombre del acceso INVERSO (desde Cliente hacia sus Pedidos); no afecta cuántas consultas se hacen al recorrer pedido.cliente en un bucle."]]},

{c:"ORM", k:`class Producto(models.Model):
    nombre = models.CharField(max_length=100)
    stock = models.IntegerField()

# Actualizar el stock de TODOS los productos, sumando 10 unidades a cada uno`, q:"¿Cuál es la forma correcta y eficiente de hacerlo con el ORM?",
 o:[["from django.db.models import F\nProducto.objects.update(stock=F('stock') + 10)",1,"F() permite referenciar el valor ACTUAL de un campo directamente en la base de datos, sumando 10 a cada fila en una sola consulta UPDATE, sin traer los objetos a Python."],
    ["for p in Producto.objects.all():\n    p.stock += 10\n    p.save()",0,"Esto funciona, pero es MUY ineficiente: hace una consulta SELECT para traer todos los productos y luego un UPDATE por cada uno, en vez de una sola consulta masiva."],
    ["Producto.objects.stock += 10",0,"Esa sintaxis no es válida; 'stock' no es un atributo del manager objects, es un campo de cada instancia — no se puede sumar así a nivel de manager."],
    ["Producto.objects.update(stock=stock + 10)",0,"Sin importar F(), la variable 'stock' no existe en ese contexto de Python — se necesita F('stock') para referirse al valor del campo dentro de la base de datos."]]},

{c:"ORM", k:`class Libro(models.Model):
    titulo = models.CharField(max_length=150)
    autor = models.CharField(max_length=100)

# Obtener solo la lista de títulos (sin instancias completas del modelo), sin duplicados`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["Libro.objects.values_list('titulo', flat=True).distinct()",1,"values_list('titulo', flat=True) devuelve una lista plana de solo ese campo (no objetos completos), y distinct() elimina duplicados."],
    ["Libro.objects.filter(titulo__unique=True)",0,"__unique no es un lookup válido en Django ORM; para eliminar duplicados en los resultados se usa el método .distinct()."],
    ["Libro.objects.values('titulo')",0,"values('titulo') devuelve diccionarios (no una lista plana de strings) y NO elimina duplicados por sí solo; faltaría distinct() y flat=True para el resultado pedido."],
    ["Libro.objects.all().titulo",0,"No se puede acceder a un campo directamente sobre un QuerySet completo con notación de punto; hay que usar values_list() o values() para extraer campos específicos."]]},

{c:"ORM", k:`class Paciente(models.Model):
    nombre = models.CharField(max_length=100)

def detalle_paciente(request, pk):
    paciente = Paciente.objects.get(pk=pk)
    return render(request, 'detalle.html', {'paciente': paciente})`, q:"¿Qué riesgo tiene usar .get(pk=pk) en vez de get_object_or_404(Paciente, pk=pk) aquí?",
 o:[["Si no existe un Paciente con ese pk, .get() lanza una excepción no controlada (Error 500) en vez de una página 404 amigable",1,".get() lanza DoesNotExist si no encuentra el registro, lo cual sin manejo explícito se traduce en un error de servidor (500). get_object_or_404() captura ese caso y devuelve automáticamente una página 404 estándar."],
    ["Ningún riesgo, ambas hacen exactamente lo mismo en todos los casos",0,"No es igual: get_object_or_404() maneja automáticamente el caso de 'no encontrado' devolviendo un 404; .get() sin try/except deja pasar la excepción y rompe la vista con un error 500."],
    (["get_object_or_404 es más lento porque hace dos consultas a la base de datos",0,"get_object_or_404() internamente hace la MISMA única consulta que .get(); la diferencia está en cómo maneja el caso de error, no en el número de consultas."]),
    ["El código no compila porque .get() requiere un try/except obligatorio",0,"El código SÍ compila y corre; el problema no es de sintaxis sino de comportamiento en tiempo de ejecución cuando el registro no existe."]]},

{c:"ORM", k:`class Cliente(models.Model):
    nombre = models.CharField(max_length=100)
class Pedido(models.Model):
    cliente = models.ForeignKey(Cliente, on_delete=models.CASCADE, related_name='pedidos')
    monto = models.DecimalField(max_digits=10, decimal_places=2)

# Clientes cuyo monto TOTAL de pedidos supera 1000, con ese total incluido`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["from django.db.models import Sum\nCliente.objects.annotate(total=Sum('pedidos__monto')).filter(total__gt=1000)",1,"annotate() calcula el total por cada cliente (Sum sobre la relación inversa 'pedidos'), y luego filter() se aplica DESPUÉS sobre ese campo ya calculado, filtrando los que superan 1000."],
    ["Cliente.objects.filter(pedidos__monto__sum__gt=1000)",0,"No existe un lookup '__sum' dentro de filter() para sumar campos relacionados directamente; sumar requiere la función Sum() combinada con annotate()."],
    ["Cliente.objects.aggregate(total=Sum('pedidos__monto')).filter(total__gt=1000)",0,"aggregate() devuelve un diccionario con un solo resultado global, no un QuerySet — no se le puede encadenar .filter() después."],
    ["from django.db.models import Sum\nCliente.objects.filter(total__gt=1000).annotate(total=Sum('pedidos__monto'))",0,"El orden importa: filter() no puede usar 'total' ANTES de que annotate() lo haya calculado. El annotate() debe ir primero, y el filter() sobre el campo calculado, después."]]},

{c:"ORM", k:`class Evento(models.Model):
    nombre = models.CharField(max_length=100)
    fecha = models.DateTimeField()

# Los 5 eventos más próximos a partir de hoy`, q:"¿Cuál es la sentencia ORM correcta?",
 o:[["from django.utils import timezone\nEvento.objects.filter(fecha__gte=timezone.now()).order_by('fecha')[:5]",1,"Filtra eventos con fecha desde ahora en adelante (__gte), los ordena del más próximo al más lejano, y el slice [:5] limita a los primeros 5 resultados."],
    ["Evento.objects.order_by('fecha').limit(5)",0,".limit() no es un método de los QuerySets de Django; para limitar resultados se usa slicing de Python, como [:5]."],
    ["Evento.objects.filter(fecha__gte=timezone.now())[:5].order_by('fecha')",0,"El orden de las operaciones importa: ordenar DESPUÉS de recortar con slice puede dar resultados inconsistentes. Se debe order_by() antes de aplicar el slice."],
    ["Evento.objects.all()[:5].filter(fecha__gte=timezone.now())",0,"Una vez aplicado un slice ([:5]), el QuerySet queda 'congelado' y ya no se le pueden encadenar más filtros — Django lanza un error en ese caso."]]},

// ===== DEBUG VISTAS FUNCIÓN (10) =====
{c:"Debug vista función", k:`1  def crear_pedido(request):
2      if request.method == 'POST':
3          form = PedidoForm(request.POST)
4          if form.is_valid():
5              pedido = form.save()
6              pedido.cliente = request.user
7              messages.success(request, "Pedido creado.")
8              return redirect('pedido_list')
9      else:
10         form = PedidoForm()
11     return render(request, 'pedido_form.html', {'form': form})`,
 q:"Necesitan que 'cliente' se asigne automáticamente al usuario que crea el pedido. ¿Qué línea causa que esto NO funcione?",
 o:[["5",1,"form.save() SIN commit=False guarda el objeto en la BD inmediatamente. La línea 6 modifica pedido.cliente DESPUÉS de que ya se guardó, y nunca se vuelve a llamar .save(), así que el cambio nunca llega a la base de datos."],
    ["3",0,"Esa línea solo crea el formulario con los datos del POST; no tiene relación con el momento en que se guarda el objeto."],
    ["6",0,"Esta línea en sí es correcta (asigna el valor); el problema es que ocurre DESPUÉS de un guardado que ya fue definitivo en la línea 5, y falta un segundo .save()."],
    ["8",0,"El redirect solo redirige después de todo el proceso; no afecta si el campo cliente se guardó o no en la base de datos."]]},

{c:"Debug vista función", k:`1  def actualizar_producto(request, pk):
2      producto = get_object_or_404(Producto, pk=pk)
3      if request.method == 'POST':
4          form = ProductoForm(request.POST, instance=producto)
5          if form.is_valid():
6              form.save()
7              return redirect('producto_detail', pk=pk)
8      else:
9          form = ProductoForm()
10     return render(request, 'producto_form.html', {'form': form})`,
 q:"Al editar un producto existente, el formulario siempre aparece vacío en vez de mostrar los datos actuales. ¿Qué línea causa el error?",
 o:[["9",1,"En la rama del método GET (cuando se muestra el formulario por primera vez), se crea ProductoForm() SIN pasarle 'instance=producto'. Por eso el formulario aparece vacío en vez de precargado con los datos del producto."],
    ["2",0,"Esta línea obtiene correctamente el producto según su pk; el problema no está aquí sino en cómo se construye el formulario para mostrarlo."],
    ["4",0,"Esta línea SÍ pasa 'instance=producto' correctamente, pero solo se ejecuta cuando el método es POST (al enviar el formulario), no quando se muestra por primera vez."],
    ["6",0,"form.save() en la rama POST está correcto; el bug está en la rama GET (línea 9), donde falta pasar la instancia para precargar los datos."]]},

{c:"Debug vista función", k:`1  def eliminar_producto(request, pk):
2      producto = get_object_or_404(Producto, pk=pk)
3      if request.method == 'POST':
4          producto.delete()
5          messages.success(request, "Producto eliminado.")
6          return redirect('producto_list')
7      return render(request, 'producto_confirm_delete.html', {'producto': producto})`,
 q:"El modelo, urls, template y form no tienen errores. Si al confirmar el borrado no elimina el producto, ¿qué es lo más probable?",
 o:[["El <form> del template no tiene method=\"POST\" o le falta el {% csrf_token %}",1,"La vista en sí está bien: get_object_or_404, delete() y redirect son correctos. Si el borrado no se ejecuta, lo más común es que el formulario del HTML no esté enviando realmente una petición POST, o le falte el token CSRF, lo cual Django rechaza silenciosamente."],
    ["La línea 4 debería ser producto.remove() en vez de producto.delete()",0,".delete() es el método correcto y estándar del ORM de Django para eliminar una instancia; .remove() no es un método válido para esto en un modelo individual."],
    ["Falta un form = ProductoForm() antes del if",0,"Esta vista no necesita un ProductoForm porque no se está editando ni creando datos, solo confirmando un borrado; no falta ningún formulario aquí."],
    ["get_object_or_404 no funciona con pk, solo con id",0,"pk (primary key) es el nombre genérico que Django acepta perfectamente en get_object_or_404, sea cual sea el nombre real del campo clave primaria."]]},

{c:"Debug vista función", k:`1  def listar_productos(request):
2      query = request.GET.get('q')
3      productos = Producto.objects.all()
4      if query:
5          productos = productos.filter(nombre__icontains=query)
6      return render(request, 'producto_list.html', {'productos': productos})`,
 q:"El formulario de búsqueda en el HTML envía el campo por GET con name=\"q\". ¿Hay algún error en esta vista?",
 o:[["No hay error, la vista es correcta",1,"request.GET.get('q') coincide exactamente con el método (GET) y el nombre del campo ('q') que envía el formulario. El filtro se aplica solo si hay texto de búsqueda, y si no, se listan todos los productos. Todo consistente."],
    ["La línea 2 debería ser request.POST.get('q')",0,"Sería un error CAMBIAR a POST, porque el enunciado dice explícitamente que el formulario envía por GET. Usar POST.get() aquí SÍ rompería la búsqueda, no al revés."],
    ["La línea 5 debería usar nombre__exact en vez de nombre__icontains",0,"__icontains es apropiado para una búsqueda flexible (coincidencia parcial, sin importar mayúsculas/minúsculas); __exact exigiría una coincidencia perfecta, lo cual sería peor para una barra de búsqueda."],
    ["Falta un csrf_token porque se está leyendo un formulario",0,"El token CSRF es necesario para formularios que se ENVÍAN por POST (que modifican datos). Una búsqueda por GET no requiere csrf_token."]]},

{c:"Debug vista función", k:`1  def registrar_usuario(request):
2      if request.method == 'POST':
3          form = RegistroForm(request.POST)
4          if form.is_valid():
5              usuario = form.save()
6              login(request, usuario)
7              return redirect('home')
8          else:
9              messages.error(request, "Revisa los datos.")
10     else:
11         form = RegistroForm()
12     return render(request, 'registro.html', {'form': form})`,
 q:"¿Esta vista tiene algún error que impida su funcionamiento?",
 o:[["No, el flujo está completo y correcto",1,"Maneja bien ambos métodos (GET muestra el form vacío, POST lo procesa), valida antes de guardar, hace login tras el registro y siempre retorna un render o un redirect en cada rama posible. No hay errores."],
    ["Falta el commit=False en la línea 5",0,"No hace falta aquí: no se necesita modificar el objeto 'usuario' antes de guardarlo (a diferencia de otros casos donde se asigna un campo extra), así que form.save() directo es correcto."],
    ["La línea 6 debería ir antes de la línea 5",0,"No tendría sentido: login() necesita recibir el objeto 'usuario' YA guardado (creado por form.save() en la línea 5); invertir el orden causaría un error porque 'usuario' no existiría aún."],
    ["Falta un return explícito en la línea 9",0,"No hace falta un return ahí porque el código continúa naturalmente hasta la línea 12, donde SÍ hay un render() que muestra de nuevo el formulario con el mensaje de error — ese es el comportamiento esperado."]]},

{c:"Debug vista función", k:`1  def detalle_pedido(request, pk):
2      pedido = get_object_or_404(Pedido, pk=pk)
3      items = Item.objects.filter(pedido_id=pk)
4      context = {
5          'pedido': pedido,
6          'items' = items
7      }
8      return render(request, 'pedido_detail.html', context)`,
 q:"Le indican que el modelo, las importaciones, las rutas y la plantilla no tienen errores. ¿Qué línea tiene el error que impide que la vista funcione?",
 o:[["6",1,"Dentro de un diccionario en Python, cada par debe escribirse con dos puntos (clave: valor), no con un signo igual (=). 'items' = items es un SyntaxError."],
    ["3",0,"Esta línea es válida: filtra los Item cuyo campo pedido_id coincide con pk, una consulta ORM perfectamente correcta."],
    ["2",0,"get_object_or_404 con el modelo y pk está bien escrito y es la forma estándar de obtener un objeto o lanzar un 404."],
    ["8",0,"render() con la request, el nombre de la plantilla y el diccionario de contexto es la sintaxis correcta; el problema está antes, en cómo se construyó ese diccionario."]]},

{c:"Debug vista función", k:`1  def crear_comentario(request, post_id):
2      post = get_object_or_404(Post, pk=post_id)
3      if request.method == 'POST':
4          form = ComentarioForm(request.POST)
5          if form.is_valid():
6              comentario = form.save(commit=False)
7              comentario.autor = request.user
8              return redirect('post_detail', pk=post_id)
9      form = ComentarioForm()
10     return render(request, 'post_detail.html', {'post': post, 'form': form})`,
 q:"Le indican que el resto no tiene errores. Al enviar un comentario válido, este nunca aparece guardado en la base de datos. ¿Qué línea causa el problema?",
 o:[["Falta una línea 'comentario.save()' después de la línea 7",1,"form.save(commit=False) en la línea 6 crea el objeto SOLO en memoria, sin guardarlo en la BD. Se le asigna el autor en la línea 7, pero nunca se llama a comentario.save() para persistirlo — por eso nunca queda guardado."],
    ["6",0,"commit=False en sí es correcto AQUÍ, porque se necesita modificar 'autor' antes de guardar definitivamente. El problema no es usar commit=False, sino que falta el .save() final después de la línea 7."],
    ["4",0,"Crear el formulario con ComentarioForm(request.POST) es la forma correcta de recibir los datos enviados por POST."],
    ["9",0,"Esta línea solo se usa como formulario vacío de respaldo si la validación falla; no tiene relación con por qué el comentario válido no se guarda."]]},

{c:"Debug vista función", k:`1  def cambiar_password(request):
2      if request.method == 'POST':
3          form = PasswordChangeForm(request.user, request.POST)
4          if form.is_valid():
5              user = form.save()
6              messages.success(request, "Contraseña actualizada.")
7              return redirect('login')
8      else:
9          form = PasswordChangeForm(request.user)
10     return render(request, 'cambiar_password.html', {'form': form})`,
 q:"Le indican que el resto no tiene errores. Después de cambiar la contraseña exitosamente, Django cierra la sesión del usuario inesperadamente en la siguiente petición. ¿Cuál es la causa más probable?",
 o:[["Falta llamar a update_session_auth_hash(request, user) después de guardar el formulario",1,"Cambiar la contraseña invalida el hash de sesión anterior en Django por seguridad, lo que cierra la sesión automáticamente. Se necesita update_session_auth_hash(request, user) justo después de form.save() para mantener la sesión activa."],
    ["La línea 7 debería redirigir a 'home' en vez de 'login'",0,"El destino del redirect es una decisión de diseño, no un bug técnico; el cierre inesperado de sesión ocurre por el hash de auth invalidado, sin importar a dónde se redirija después."],
    ["form.save() en la línea 5 no guarda realmente la nueva contraseña",0,"PasswordChangeForm().save() SÍ guarda correctamente la nueva contraseña del usuario; el problema no es que no se guarde, sino que la sesión se invalida por el cambio de hash."],
    ["Falta pasar commit=False en la línea 5",0,"PasswordChangeForm no sigue el patrón típico de ModelForm con commit=False; su .save() ya maneja internamente el guardado del cambio de contraseña de forma correcta."]]},

{c:"Debug vista función", k:`1  def buscar_paciente(request):
2      resultados = []
3      if 'q' in request.GET:
4          query = request.GET['q']
5          resultados = Paciente.objects.filter(
6              Q(nombre__icontains=query) |
7              Q(cedula__icontains=query)
8          )
9      return render(request, 'busqueda.html', {'resultados': resultados})`,
 q:"Le indican que el resto no tiene errores, pero al ejecutar la vista se produce un NameError. ¿Qué línea causa el problema?",
 o:[["Falta 'from django.db.models import Q' al inicio del archivo",1,"El código usa Q() en las líneas 6 y 7, pero Q no está definida en ningún lado del fragmento — falta importarla desde django.db.models. Sin ese import, Python lanza NameError: name 'Q' is not defined."],
    ["3",0,"'q' in request.GET es una forma válida de verificar si el parámetro existe en la petición GET; no genera ningún NameError."],
    ["4",0,"request.GET['q'] es correcto para acceder al valor cuando ya se confirmó (línea 3) que la clave existe en el diccionario GET."],
    ["9",0,"render() con el contexto {'resultados': resultados} es sintaxis válida; el NameError no proviene de esta línea sino de usar Q() sin haberla importado."]]},

{c:"Debug vista función", k:`1  def marcar_leido(request, notif_id):
2      notif = get_object_or_404(Notificacion, id=notif_id, usuario=request.user)
3      notif.leido = True
4      notif.save()
5      return JsonResponse({'status': 'ok'})`,
 q:"Le indican que el modelo y las urls no tienen errores, y que la vista se llama mediante fetch() desde JavaScript. ¿Falta algo importante en esta vista?",
 o:[["Falta el import 'from django.http import JsonResponse' al inicio del archivo",1,"JsonResponse se usa en la línea 5, pero si no se importa desde django.http, Python lanza un NameError apenas se ejecuta esa línea — un error muy común al copiar snippets sin revisar los imports."],
    ["Falta convertir notif.leido a string antes de guardarlo",0,"leido es un campo booleano (True/False); no necesita convertirse a string para guardarse correctamente en la base de datos."],
    ["Falta un return render() en vez de JsonResponse",0,"Para una vista llamada desde fetch() (una petición AJAX/API), JsonResponse es exactamente lo correcto — se espera una respuesta JSON, no una página HTML renderizada."],
    ["get_object_or_404 no acepta dos filtros como 'id' y 'usuario' a la vez",0,"get_object_or_404 sí acepta múltiples condiciones de filtro simultáneamente, igual que .get(); esto es útil justamente para verificar que la notificación pertenezca al usuario correcto."]]},

// ===== DEBUG VISTAS BASADAS EN CLASES (10) =====
{c:"Debug vista clase", k:`1  class PacienteListView(ListView):
2      model = Paciente
3      template_name = 'paciente_list.html'
4      context_object_name = 'pacientes'
5      paginate_by = 10
6
7      def get_queryset(self):
8          queryset = super().get_queryset()
9          query = self.request.POST.get('q')
10         if query:
11             queryset = queryset.filter(nombre__icontains=query)
12         return queryset`,
 q:"Le indican que el formulario de búsqueda en el HTML envía el campo 'q' por método GET. ¿Qué línea tiene el error?",
 o:[["9",1,"La vista busca el parámetro con self.request.POST.get('q'), pero el formulario envía los datos por GET, no por POST. Esa desconexión hace que 'query' siempre sea None y el filtro nunca se aplique."],
    ["8",0,"super().get_queryset() es la forma correcta de obtener el queryset base definido por 'model' antes de aplicar filtros adicionales."],
    ["11",0,"Este filtro en sí está bien escrito (nombre__icontains=query); el problema es que 'query' nunca tiene valor porque se está leyendo del método incorrecto (POST en vez de GET)."],
    ["5",0,"paginate_by = 10 es una configuración válida de ListView para paginar resultados; no tiene relación con el bug de la búsqueda."]]},

{c:"Debug vista clase", k:`1  class PacienteCreateView(CreateView):
2      model = Paciente
3      form_class = PacienteForm
4      template_name = 'paciente_form.html'
5
6      def form_valid(self, form):
7          paciente = form.save(commit=False)
8          paciente.usuario_creado = self.request.user
9          return super().form_valid(form)`,
 q:"Le indican que el resto no tiene errores. Al crear un paciente, el campo usuario_creado siempre queda vacío en la base de datos. ¿Qué falta?",
 o:[["Falta llamar a paciente.save() después de la línea 8, antes del super().form_valid(form)",1,"form.save(commit=False) solo crea el objeto en memoria. Se le asigna usuario_creado en la línea 8, pero sin un paciente.save() explícito ese cambio nunca se persiste. super().form_valid(form) internamente vuelve a guardar el 'form', pero usando el objeto original del form, no la variable 'paciente' ya modificada, si no se guardó antes."],
    ["Falta agregar success_url a la clase",0,"success_url afecta a dónde se redirige DESPUÉS de guardar; no tiene relación con que el campo usuario_creado no se guarde en la base de datos."],
    ["La línea 7 debería ser form.save() sin commit=False",0,"Si se quitara commit=False, el objeto se guardaría INMEDIATAMENTE sin el campo usuario_creado asignado (porque eso ocurre después, en la línea 8) — el problema seguiría existiendo."],
    ["form_valid no es un método válido de CreateView",0,"form_valid() es exactamente el método que CreateView invoca cuando el formulario pasa la validación, y es el lugar correcto para personalizar el guardado."]]},

{c:"Debug vista clase", k:`1  class PacienteUpdateView(UpdateView):
2      model = Paciente
3      form_class = PacienteForm
4      template_name = 'paciente_form.html'
5      success_url = reverse_lazy('paciente_list')`,
 q:"¿Por qué en success_url se usa reverse_lazy('paciente_list') y no simplemente reverse('paciente_list')?",
 o:[["Porque success_url se evalúa cuando se CARGA la clase (import time), y en ese momento las urls todavía podrían no estar completamente registradas; reverse_lazy() retrasa la evaluación hasta que realmente se necesita",1,"reverse() resuelve la URL inmediatamente al ejecutarse esa línea, que ocurre cuando Python importa el archivo (antes de que todas las urls del proyecto estén cargadas). reverse_lazy() es una versión perezosa que espera a resolver la URL hasta el momento real de uso, evitando errores de importación circular."],
    ["No hay ninguna diferencia real, son intercambiables siempre",0,"Hay una diferencia importante en el MOMENTO de evaluación: usar reverse() normal como atributo de clase puede causar errores si las urls no están cargadas todavía en ese punto de la ejecución."],
    ["reverse_lazy() es más rápido en tiempo de ejecución",0,"La diferencia no es de rendimiento en ejecución, sino de CUÁNDO se resuelve la URL (import time vs. momento de uso real)."],
    ["reverse() no existe en Django, solo reverse_lazy()",0,"Ambas funciones existen en Django; reverse() es la versión inmediata y se usa normalmente DENTRO de funciones/métodos, donde ya es seguro resolver la URL."]]},

{c:"Debug vista clase", k:`1  class PacienteDetailView(DetailView):
2      model = Paciente
3      template_name = 'paciente_detail.html'
4      context_object_name = 'paciente'
5
6      def get_context_data(self, **kwargs):
7          context['consultas'] = Consulta.objects.filter(paciente=self.object)
8          return context`,
 q:"Le indican que el modelo, urls y template no tienen errores. ¿Qué línea tiene el error que impide que la vista funcione?",
 o:[["Falta 'context = super().get_context_data(**kwargs)' antes de la línea 7",1,"El método usa la variable 'context' en la línea 7, pero nunca fue creada — falta llamar primero a super().get_context_data(**kwargs) para obtener el diccionario base de contexto antes de agregarle 'consultas'."],
    ["4",0,"context_object_name = 'paciente' está correctamente definido; determina el nombre con el que el objeto principal estará disponible en el template."],
    ["1",0,"La declaración de la clase heredando de DetailView es correcta y estándar."],
    ["self.object en la línea 7",0,"self.object es un atributo válido que DetailView ya define automáticamente con el objeto principal obtenido; el problema no está ahí sino en que falta inicializar la variable 'context'."]]},

{c:"Debug vista clase", k:`1  class PacienteDeleteView(DeleteView):
2      model = Paciente
3      template_name = 'paciente_confirm_delete.html'
4      success_url = reverse_lazy('paciente_list')`,
 q:"¿Qué método HTTP debe usar el formulario de confirmación en el template para que esta vista realmente elimine el objeto?",
 o:[["POST",1,"DeleteView de Django SOLO ejecuta la eliminación cuando recibe una petición POST (su método delete() internamente llama a form_valid solo en ese caso). Si el formulario usa GET, la vista solo mostrará la página de confirmación sin borrar nada."],
    ["GET",0,"Con GET, DeleteView únicamente MUESTRA la página de confirmación (renderiza el template), pero nunca ejecuta el borrado real — eso requiere específicamente un POST."],
    ["PUT",0,"Los formularios HTML estándar no soportan el método PUT directamente, y DeleteView de Django está diseñado para trabajar con GET (mostrar confirmación) y POST (ejecutar borrado)."],
    ["No importa el método, DeleteView borra en cualquier caso",0,"Sí importa: DeleteView distingue explícitamente entre GET (solo confirma) y POST (ejecuta el borrado real) por razones de seguridad, para evitar borrados accidentales desde un simple enlace."]]},

{c:"Debug vista clase", k:`1  class ProductoListView(ListView):
2      model = Producto
3      template_name = 'producto_list.html'
4      context_object_name = 'items'
5
6  <!-- en producto_list.html -->
7  {% for producto in productos %}
8    {{ producto.nombre }}
9  {% endfor %}`,
 q:"Le indican que el modelo, urls y form no tienen errores. Al renderizar la página, la lista de productos aparece siempre vacía. ¿Cuál es la causa?",
 o:[["El template itera sobre 'productos', pero context_object_name está definido como 'items' — el nombre no coincide",1,"context_object_name='items' hace que la variable disponible en el template se llame 'items', no 'productos'. El {% for producto in productos %} busca una variable 'productos' que nunca existe en ese contexto, así que el bucle no encuentra nada que iterar."],
    ["Falta definir paginate_by en la vista",0,"paginate_by es opcional; su ausencia no hace que la lista aparezca vacía, solo significa que no habrá paginación y se mostrarán todos los resultados de una vez."],
    ["El modelo Producto no puede usarse con ListView",0,"Cualquier modelo estándar de Django puede usarse perfectamente con ListView; no hay ninguna restricción especial para el modelo Producto."],
    ["Falta el método get_queryset() en la vista",0,"No es obligatorio definir get_queryset(); ListView ya genera automáticamente un queryset con Producto.objects.all() usando solo el atributo 'model'."]]},

{c:"Debug vista clase", k:`1  from django.contrib.auth.mixins import LoginRequiredMixin
2  class PacienteCreateView(CreateView, LoginRequiredMixin):
3      model = Paciente
4      form_class = PacienteForm
5      template_name = 'paciente_form.html'
6      login_url = 'login'`,
 q:"¿Hay algún problema con el orden de las clases base en la línea 2?",
 o:[["Sí, LoginRequiredMixin debe ir PRIMERO en la lista de herencia, antes de CreateView",1,"En Django, los Mixins deben colocarse ANTES de la vista genérica en el orden de herencia (class PacienteCreateView(LoginRequiredMixin, CreateView)). Django resuelve la cadena de métodos de izquierda a derecha (MRO), y si el mixin va después, su lógica de redirección por falta de login puede no aplicarse correctamente."],
    ["No, el orden de las clases base nunca importa en Python",0,"Sí importa: Python usa el 'Method Resolution Order' (MRO), que determina en qué orden se buscan y ejecutan los métodos heredados — invertir el orden de los mixins puede cambiar el comportamiento real de la vista."],
    ["El error está en login_url, debería ser una URL completa como '/login/'",0,"login_url puede ser perfectamente el NOMBRE de una url (como 'login', usado con reverse internamente) en vez de una ruta completa; ambas formas son válidas en Django."],
    ["LoginRequiredMixin no existe en Django, hay que crearlo manualmente",0,"LoginRequiredMixin es una clase estándar incluida en django.contrib.auth.mixins, no hace falta crearla manualmente."]]},

{c:"Debug vista clase", k:`1  class PacienteUpdateView(UpdateView):
2      model = Paciente
3      form_class = PacienteForm
4      template_name = 'paciente_form.html'
5
6      def get_success_url(self):
7          return reverse('paciente_detail', pk=self.object.pk)`,
 q:"Le indican que el resto no tiene errores. Al guardar exitosamente, Django lanza un error relacionado con los argumentos de reverse(). ¿Qué está mal en la línea 7?",
 o:[["reverse() necesita los argumentos de la URL dentro de kwargs={'pk': ...}, no como parámetro directo pk=...",1,"La función reverse() de Django espera los parámetros de la URL empaquetados en el argumento kwargs (un diccionario), así: reverse('paciente_detail', kwargs={'pk': self.object.pk}) — pasarlo directo como pk=... no es la sintaxis correcta y causa un TypeError."],
    ["get_success_url no es un método válido de UpdateView",0,"get_success_url() es precisamente el método recomendado en UpdateView cuando la URL de éxito necesita ser DINÁMICA (depende del objeto guardado), a diferencia de success_url que es un valor fijo."],
    ["self.object no existe en get_success_url",0,"self.object SÍ está disponible en ese punto, porque get_success_url() se llama DESPUÉS de que UpdateView ya guardó el objeto y lo asignó a self.object."],
    ["Debería usarse success_url en vez de get_success_url",0,"Cuando la URL depende de datos del objeto (como su pk), se necesita el método get_success_url() dinámico; success_url como atributo fijo no podría incluir un pk variable."]]},

{c:"Debug vista clase", k:`1  class PacienteListView(ListView):
2      model = Paciente
3      template_name = 'paciente_list.html'
4      context_object_name = 'pacientes'
5
6      def get_queryset(self):
7          return Paciente.objects.filter(activo=True).order_by('nombre')`,
 q:"¿Esta vista tiene algún error?",
 o:[["No, está correctamente sobreescrito get_queryset() para personalizar el listado",1,"Sobrescribir get_queryset() es la forma estándar y recomendada de personalizar qué registros muestra un ListView (en este caso, solo los activos, ordenados por nombre). No hay ningún error."],
    ["Debería llamar a super().get_queryset() antes de filtrar",0,"No es obligatorio: cuando se reemplaza COMPLETAMENTE la lógica del queryset (como aquí, empezando desde Paciente.objects directamente), no es necesario partir del queryset base de super()."],
    ["order_by debe ir antes de filter, no después",0,"El orden de encadenamiento entre filter() y order_by() no afecta el resultado final; ambos se combinan en la consulta SQL final sin importar la secuencia en que se escriban."],
    ["get_queryset debe recibir algún parámetro además de self",0,"get_queryset(self) no necesita parámetros adicionales; toda la información que necesita (como self.request) ya está disponible a través de 'self'."]]},

// ===== COMMIT=FALSE / FORMS (5) =====
{c:"Forms", k:`class PacienteForm(forms.ModelForm):
    class Meta:
        model = Paciente
        fields = ['nombre', 'cedula', 'direccion']

form = PacienteForm(request.POST)
if form.is_valid():
    paciente = form.save(commit=False)
    paciente.usuario_creado = request.user
    paciente.save()`, q:"¿Por qué es necesario usar commit=False en este flujo?",
 o:[["Porque hay que asignar 'usuario_creado' (un campo que no viene del formulario) ANTES de guardar definitivamente en la base de datos",1,"commit=False crea el objeto Paciente en memoria sin guardarlo aún, dando la oportunidad de completar campos adicionales (como usuario_creado, que no está en el formulario) antes de persistirlo con paciente.save()."],
    ["Porque ModelForm nunca puede guardar directo con form.save()",0,"form.save() sin commit=False SÍ guarda directo y es válido en la mayoría de los casos; commit=False solo se necesita cuando hace falta modificar el objeto ANTES de guardarlo."],
    ["Porque 'nombre', 'cedula' y 'direccion' requieren validación adicional",0,"La validación de esos campos ya ocurre en form.is_valid(); commit=False no tiene relación con la validación, sino con controlar EL MOMENTO en que se guarda el objeto en la base de datos."],
    ["Porque el campo usuario_creado está en la lista de 'fields'",0,"Es justo lo contrario: usuario_creado NO está en 'fields', por eso no llega desde el formulario y hay que asignarlo manualmente antes del guardado final."]]},

{c:"Forms", k:`class ProductoForm(forms.ModelForm):
    class Meta:
        model = Producto
        fields = ['nombre', 'precio', 'stock']
    def clean_precio(self):
        precio = self.cleaned_data['precio']
        if precio <= 0:
            raise forms.ValidationError("El precio debe ser mayor a 0")
        return precio`, q:"¿Qué hace específicamente el método clean_precio()?",
 o:[["Valida y limpia SOLO el campo 'precio' de forma individual, además de las validaciones automáticas del ModelForm",1,"Los métodos clean_<nombre_campo>() permiten agregar validación PERSONALIZADA a un campo específico. Aquí se rechaza cualquier precio menor o igual a 0, además de las validaciones automáticas que Django ya aplica según el tipo de campo del modelo."],
    ["Reemplaza TODA la validación del formulario, ignorando las demás reglas",0,"clean_precio() solo AGREGA una validación extra sobre ese campo puntual; las demás validaciones automáticas del ModelForm (tipos de dato, campos requeridos, etc.) se siguen aplicando con normalidad."],
    ["Se ejecuta automáticamente sin necesidad de llamar form.is_valid()",0,"clean_precio(), como todos los métodos clean, se ejecuta internamente CUANDO se llama a form.is_valid() — no se dispara solo, necesita esa llamada para activarse."],
    ["Modifica directamente el valor en la base de datos",0,"clean_precio() solo valida y devuelve un valor 'limpio' dentro del proceso de validación del formulario; no toca la base de datos en ningún momento, eso ocurre después con form.save()."]]},

{c:"Forms", k:`form = PacienteForm(request.POST)
if form.is_valid():
    form.save()
else:
    print(form.errors)`, q:"Si el formulario NO es válido, ¿qué contiene form.errors?",
 o:[["Un diccionario con cada campo que falló y la lista de mensajes de error asociados a ese campo",1,"form.errors es un objeto tipo diccionario donde cada clave es el nombre del campo con problemas, y el valor es una lista de los mensajes de error específicos para ese campo (por ejemplo, 'Este campo es obligatorio')."],
    ["Un booleano que indica si hubo o no errores",0,"Ese sería el resultado de form.is_valid() (True/False). form.errors en cambio contiene el DETALLE de qué campos fallaron y por qué, no solo un sí/no."],
    ["Está vacío siempre que is_valid() devuelva False",0,"Es justo lo contrario: cuando is_valid() es False, form.errors se LLENA con los detalles de los problemas encontrados; cuando is_valid() es True, form.errors queda vacío."],
    ["Una excepción que detiene la ejecución del programa",0,"form.errors no lanza ninguna excepción; es simplemente un atributo de datos que se puede inspeccionar o mostrar en el template sin interrumpir el flujo del programa."]]},

{c:"Forms", k:`class ConsultaForm(forms.ModelForm):
    class Meta:
        model = Consulta
        fields = '__all__'
        exclude = ['paciente']`, q:"¿Qué problema tiene esta definición de Meta?",
 o:[["No se pueden usar 'fields' y 'exclude' al mismo tiempo en la misma clase Meta — Django lanza un error de configuración",1,"Django exige elegir UNA sola estrategia: o listas explícitamente los campos con 'fields', o defines cuáles excluir con 'exclude', pero no ambas combinadas — es una configuración ambigua y no está permitida."],
    ["No hay ningún problema, es una configuración válida y común",0,"SÍ hay un problema real: mezclar fields='__all__' con exclude en la misma Meta genera un error explícito al definir la clase, antes incluso de usarla."],
    ["El problema es que 'paciente' no existe como campo del modelo",0,"El error no depende de si 'paciente' existe o no como campo; el problema es puramente de configuración: no se pueden combinar 'fields' y 'exclude' al mismo tiempo."],
    ["fields='__all__' no es una sintaxis válida en Django",0,"fields='__all__' SÍ es válido y significa 'incluir todos los campos del modelo'; el conflicto surge únicamente al combinarlo con 'exclude' en la misma definición."]]},

{c:"Forms", k:`class ContactoForm(forms.Form):
    nombre = forms.CharField(max_length=100)
    email = forms.EmailField()
    mensaje = forms.CharField(widget=forms.Textarea)

form = ContactoForm(request.POST)`, q:"¿Cuál es la principal diferencia entre esta clase (forms.Form) y un forms.ModelForm?",
 o:[["forms.Form define los campos manualmente y no está ligado a ningún modelo; no tiene un método .save() automático que cree un registro en la base de datos",1,"forms.Form es un formulario genérico, útil cuando los datos NO corresponden directamente a un modelo (como un formulario de contacto). A diferencia de ModelForm, no genera campos automáticamente desde un modelo ni incluye un .save() que persista en la base de datos."],
    ["No hay ninguna diferencia real entre ambos",0,"Sí hay una diferencia clave: ModelForm se conecta a un modelo específico (vía class Meta) y puede guardar directamente con .save(); forms.Form es independiente de cualquier modelo y no ofrece ese método por defecto."],
    ["forms.Form es más nuevo y reemplaza a ModelForm",0,"Ambos coexisten en Django y sirven para casos distintos: ModelForm cuando los datos van a un modelo, forms.Form cuando no hay un modelo directamente involucrado (como una simple búsqueda o contacto)."],
    ["forms.Form no permite validación de campos",0,"forms.Form sí soporta validación completa (clean_<campo>, clean(), validators en cada campo); la validación funciona igual que en ModelForm, la diferencia está en la conexión (o no) con un modelo."]]},

// ===== IMPORTS ENTRE ARCHIVOS / ATRIBUTOS DE CLASE COMPARTIDOS (5) =====
{c:"Imports y módulos", k:`# archivo cargo.py
class Cargo:
    secuencia = 0
    def __init__(self, desc="Sin cargo"):
        Cargo.secuencia += 1
        self.codigo = Cargo.secuencia
        self.descripcion = desc

cargo1 = Cargo()
cargo2 = Cargo("Docente")

# archivo otro.py — SOLO se importa la clase Cargo desde cargo.py
from cargo import Cargo
cargo3 = Cargo()
print(cargo3.codigo)`, q:"¿Qué valor tiene cargo3.codigo en otro.py, si cargo.py no protege la creación de cargo1/cargo2 con if __name__?",
 o:[["3",1,"Al importar cargo.py, Python EJECUTA todo el archivo una vez, incluyendo 'cargo1 = Cargo()' y 'cargo2 = Cargo(\"Docente\")'. Eso deja 'secuencia' en 2 ANTES de que otro.py cree cargo3, así que cargo3 se convierte en el tercer cargo → código 3."],
    ["1",0,"Sería 1 solo si cargo.py protegiera la creación de cargo1 y cargo2 con 'if __name__ == \"__main__\":', evitando que se ejecuten al ser importado. Sin esa protección, esas líneas SÍ corren al hacer el import."],
    ["0",0,"El atributo de clase 'secuencia' nunca se queda en 0 una vez que se crea al menos una instancia — el constructor siempre lo incrementa, sea cual sea el archivo que crea el objeto."],
    ["Error, no se puede acceder a cargo3.codigo desde otro archivo",0,"No hay ningún error de acceso: al importar la clase, sus instancias funcionan exactamente igual desde cualquier archivo, incluyendo el acceso a sus atributos públicos como 'codigo'."]]},

{c:"Imports y módulos", k:`# archivo config.py
class Config:
    valores = {}   # atributo de CLASE, un solo diccionario compartido
    @classmethod
    def set(cls, clave, valor):
        cls.valores[clave] = valor

# archivo modulo_a.py
from config import Config
Config.set('modo', 'produccion')

# archivo modulo_b.py — se ejecuta DESPUÉS de modulo_a.py
from config import Config
print(Config.valores)`, q:"¿Qué imprime modulo_b.py?",
 o:[["{'modo': 'produccion'}",1,"'valores' es un atributo de CLASE (un solo diccionario en memoria, compartido por todos los que importan Config). Como Python cachea los módulos ya importados, modulo_b.py obtiene la MISMA clase Config que ya fue modificada por modulo_a.py, con el cambio incluido."],
    ["{}",0,"Sería {} si 'valores' se recreara en cada import, pero Python NO vuelve a ejecutar un módulo ya importado — reutiliza la misma clase Config en memoria, con los cambios que ya se le hicieron."],
    ["Error, Config no tiene el método set",0,"@classmethod SÍ define set() como un método válido de la clase, accesible tanto desde modulo_a.py como desde modulo_b.py tras importar Config."],
    ["Depende del orden en que Python cargue los archivos, es impredecible",0,"No es impredecible: Python garantiza que un módulo se ejecuta UNA SOLA VEZ y se cachea; todos los imports posteriores reciben la misma instancia de la clase con sus cambios ya aplicados."]]},

{c:"Imports y módulos", k:`# archivo utilidades.py
def procesar():
    print("Procesando datos...")

if __name__ == "__main__":
    procesar()
    print("Ejecutado como script principal")

# archivo main.py
import utilidades`, q:"Al ejecutar main.py, ¿qué se imprime en la consola?",
 o:[["Nada, porque el bloque if __name__ == \"__main__\" solo se ejecuta cuando el archivo se corre directamente, no cuando se importa",1,"__name__ vale '__main__' SOLO en el archivo que se ejecuta directamente (main.py en este caso). Cuando utilidades.py es IMPORTADO en vez de ejecutado, su __name__ vale 'utilidades', así que el bloque if no se activa y procesar() nunca se llama."],
    ["'Procesando datos...' y 'Ejecutado como script principal'",0,"Eso ocurriría solo si utilidades.py se ejecutara DIRECTAMENTE (python utilidades.py). Al ser importado desde main.py, el bloque protegido por __name__==\"__main__\" no se activa."],
    ["Solo 'Procesando datos...'",0,"procesar() nunca se llama en este escenario porque está DENTRO del bloque protegido por __name__==\"__main__\", que no se activa al importar el módulo."],
    ["Error, no se puede importar un archivo con un bloque if __name__",0,"No hay ningún error: el patrón if __name__ == \"__main__\" es precisamente la forma estándar y segura de escribir código que se comporta distinto según si el archivo se ejecuta directo o se importa."]]},

{c:"Imports y módulos", k:`# archivo modelos.py
class Producto:
    categorias_disponibles = ["Ropa", "Tecnología", "Hogar"]   # lista de clase

# archivo vista_a.py
from modelos import Producto
Producto.categorias_disponibles.append("Deportes")

# archivo vista_b.py — se ejecuta DESPUÉS de vista_a.py
from modelos import Producto
print(len(Producto.categorias_disponibles))`, q:"¿Qué imprime vista_b.py?",
 o:[["4",1,"'categorias_disponibles' es una lista de CLASE, un solo objeto en memoria compartido por todos los que importan Producto. El .append() de vista_a.py modifica esa MISMA lista, así que vista_b.py la ve con el elemento agregado: 4 categorías en total."],
    ["3",0,"Sería 3 solo si cada import creara una copia nueva de la lista, pero las listas de clase son compartidas — el cambio hecho en vista_a.py SÍ se refleja al importar Producto desde otro archivo."],
    ["Error, no se puede modificar una lista de clase desde otro archivo",0,"No hay ninguna restricción para esto; las listas de clase son mutables y accesibles (y modificables) desde cualquier archivo que importe la clase."],
    ["Depende de qué archivo se ejecute primero",0,"Lo relevante no es cuál archivo es el 'principal', sino el ORDEN de ejecución: como el enunciado dice explícitamente que vista_a.py ya se ejecutó antes, su modificación ya está aplicada quando corre vista_b.py."]]},

{c:"Imports y módulos", k:`# archivo constantes.py
IVA = 0.15
def calcular_total(precio):
    return precio * (1 + IVA)

# archivo ventas.py
from constantes import IVA, calcular_total
IVA = 0.20   # se reasigna la variable IVA SOLO dentro de ventas.py
print(calcular_total(100))`, q:"¿Qué imprime print(calcular_total(100))?",
 o:[["115.0",1,"Al hacer 'from constantes import IVA', ventas.py recibe una COPIA del valor 0.15 en su propio espacio de nombres. Reasignar 'IVA = 0.20' en ventas.py NO modifica la IVA original dentro de constantes.py, que sigue en 0.15. calcular_total() usa la IVA definida en SU PROPIO módulo (constantes.py), así que el resultado es 100 * 1.15 = 115.0."],
    ["120.0",0,"Ese resultado usaría IVA=0.20, pero calcular_total() está definida dentro de constantes.py y usa la variable IVA de ESE módulo, no la copia reasignada localmente en ventas.py."],
    ["Error, no se puede reasignar una variable importada",0,"Sí se puede reasignar sin error; el punto clave es que reasignarla en ventas.py solo cambia la copia LOCAL de ese módulo, no afecta a la variable original dentro de constantes.py."],
    ["Depende de si constantes.py se importó antes o después",0,"El orden de import no es lo relevante aquí; lo importante es que las funciones usan las variables definidas en SU PROPIO módulo, sin importar qué reasignaciones locales se hagan en el archivo que las importa."]]},

// ===== PRINCIPIOS DE POO COMBINADOS (10) =====
{c:"Principios POO", k:`from abc import ABC, abstractmethod
class FiguraGeometrica(ABC):
    def __init__(self, color):
        self.__color = color
    def get_color(self):
        return self.__color
    @abstractmethod
    def calcular_area(self):
        pass

class Circulo(FiguraGeometrica):
    def __init__(self, radio, color):
        super().__init__(color)
        self.radio = radio
    def calcular_area(self):
        return 3.14 * (self.radio ** 2)

class Cuadrado(FiguraGeometrica):
    def __init__(self, lado, color):
        super().__init__(color)
        self.lado = lado
    def calcular_area(self):
        return self.lado ** 2

figuras = [Circulo(5,"rojo"), Cuadrado(4,"azul")]
for f in figuras:
    print(f"{f.__class__.__name__}: {f.calcular_area()}, {f.get_color()}")`, q:"¿Qué principios de la Programación Orientada a Objetos se aplican en este código?",
 o:[["Herencia, Polimorfismo y Abstracción",1,"Herencia: Circulo y Cuadrado extienden de FiguraGeometrica. Polimorfismo: el mismo bucle llama a calcular_area() y cada clase responde con SU propia implementación. Abstracción: FiguraGeometrica es una clase ABC con un método sin implementar (calcular_area), obligando a las subclases a definirlo."],
    ["Full Encapsulación, Abstracción y Herencia",0,"Sí hay encapsulación (el __color privado con getter), pero no es el foco central del código; falta mencionar el POLIMORFISMO, que es clave aquí: el mismo bucle trata distinto a cada figura según su clase real."],
    ["Abstracción, Polimorfismo y Delegación",0,"'Delegación' no es uno de los 4 pilares clásicos de la POO (son: Encapsulación, Herencia, Polimorfismo, Abstracción). Aquí sí hay claramente Herencia, que reemplaza a ese concepto en la respuesta correcta."],
    ["Herencia, Full Encapsulación y Polimorfismo",0,"Aunque hay un atributo privado (__color), el énfasis del código no está en la encapsulación sino en que FiguraGeometrica es una clase ABSTRACTA (ABC + @abstractmethod) — eso corresponde al pilar de Abstracción, no solo Encapsulación."]]},

{c:"Principios POO", k:`class Animal:
    def __init__(self, nombre):
        self.nombre = nombre
    def hacer_sonido(self):
        return "Sonido genérico"

class Perro(Animal):
    def hacer_sonido(self):
        return "Guau"

class Gato(Animal):
    def hacer_sonido(self):
        return "Miau"

animales = [Perro("Rex"), Gato("Michi"), Animal("Desconocido")]
for a in animales:
    print(a.hacer_sonido())`, q:"¿Qué principio de POO se ilustra principalmente con el bucle for al final?",
 o:[["Polimorfismo",1,"El mismo método hacer_sonido() se llama sobre distintos tipos de objeto (Perro, Gato, Animal), y CADA UNO responde de forma diferente según su propia implementación — eso es polimorfismo: 'una interfaz, múltiples comportamientos'."],
    ["Encapsulación",0,"Encapsulación se trata de ocultar datos internos (atributos privados/protegidos); aquí no hay ningún atributo oculto siendo protegido, el foco está en el comportamiento distinto de cada clase."],
    ["Abstracción",0,"Abstracción implica ocultar detalles de implementación mediante clases o métodos abstractos (como con ABC); aquí Animal es una clase normal, totalmente instanciable, sin métodos abstractos."],
    ["Composición",0,"Composición es cuando una clase contiene objetos de otra clase como atributos; aquí no hay ninguna clase conteniendo instancias de otra, solo herencia y sobreescritura de métodos."]]},

{c:"Principios POO", k:`class CuentaBancaria:
    def __init__(self, saldo_inicial):
        self.__saldo = saldo_inicial
    def depositar(self, monto):
        if monto > 0:
            self.__saldo += monto
    def retirar(self, monto):
        if 0 < monto <= self.__saldo:
            self.__saldo -= monto
    def consultar_saldo(self):
        return self.__saldo`, q:"¿Qué principio de POO se aplica principalmente en esta clase?",
 o:[["Encapsulación",1,"El saldo (__saldo) es privado y NO se puede modificar directamente desde fuera de la clase; solo se puede cambiar a través de métodos controlados (depositar/retirar) que validan las reglas de negocio antes de aplicar el cambio."],
    ["Herencia",0,"No hay ninguna clase que extienda de otra en este ejemplo; CuentaBancaria es una clase independiente, sin relación de herencia."],
    ["Polimorfismo",0,"No hay múltiples clases sobreescribiendo el mismo método con comportamientos distintos; aquí solo existe UNA clase con su propia lógica interna."],
    ["Abstracción",0,"No se usa ABC ni métodos abstractos aquí; la clase es completamente concreta y utilizable directamente, sin obligar a ninguna subclase a implementar nada."]]},

{c:"Principios POO", k:`class Empleado:
    def calcular_pago(self, horas):
        return horas * 10

class EmpleadoFreelance(Empleado):
    def calcular_pago(self, horas):
        pago_base = super().calcular_pago(horas)
        return pago_base + (pago_base * 0.1)   # 10% extra por freelance`, q:"¿Qué logra específicamente la llamada a super().calcular_pago(horas) dentro de la subclase?",
 o:[["Reutiliza la lógica del método original de la clase padre, en vez de reescribirla desde cero, y luego la extiende con lógica adicional",1,"super() permite llamar a la versión del método definida en la clase PADRE (Empleado), reutilizando ese cálculo base, y después el método de la subclase le AGREGA el 10% extra — evita duplicar la fórmula original."],
    ["Crea una nueva instancia de la clase Empleado",0,"super() no crea ninguna instancia nueva; simplemente da acceso a los métodos de la clase padre DESDE la instancia actual de la subclase, sin crear un objeto adicional."],
    ["Sobrescribe por completo el método calcular_pago() del padre",0,"Es lo contrario: en vez de sobrescribir e ignorar el método del padre, super() lo REUTILIZA como base y luego se le agrega lógica extra encima."],
    ["Es opcional y no cambia el resultado del método",0,"Sí cambia el resultado: sin super(), habría que reescribir manualmente 'horas * 10' de nuevo en la subclase, duplicando código y arriesgando inconsistencias si la fórmula del padre cambia."]]},

{c:"Principios POO", k:`class Vehiculo(ABC):
    @abstractmethod
    def arrancar(self):
        pass
    @abstractmethod
    def detener(self):
        pass

class Moto(Vehiculo):
    def arrancar(self):
        print("Moto arrancando")
    def detener(self):
        print("Moto deteniéndose")

v = Vehiculo()`, q:"¿Qué ocurre al ejecutar la última línea (v = Vehiculo())?",
 o:[["TypeError: no se puede instanciar una clase abstracta con métodos sin implementar",1,"Vehiculo hereda de ABC y tiene métodos marcados @abstractmethod SIN implementación (todos son 'pass'). Python bloquea la creación directa de instancias de una clase con métodos abstractos pendientes — solo se puede instanciar a través de una subclase que los implemente, como Moto."],
    ["Se crea el objeto sin problema, pero sin funcionalidad",0,"Python NO permite crear instancias de una clase abstracta con métodos abstractos sin implementar — lanza un TypeError inmediatamente al intentar instanciarla, no se crea ningún objeto."],
    ["Solo funciona si se le pasan parámetros al constructor",0,"El problema no es de parámetros faltantes; es que la clase es ABSTRACTA (hereda de ABC con métodos @abstractmethod). Ningún parámetro evitaría el error de instanciación directa."],
    ["Funciona igual que Moto() porque ambas heredan de ABC",0,"Moto SÍ se puede instanciar porque implementó AMBOS métodos abstractos (arrancar y detener). Vehiculo en cambio los deja sin implementar, por eso no puede instanciarse directamente."]]},

{c:"Principios POO", k:`class Pago:
    def procesar(self, monto):
        print(f"Procesando pago genérico de {monto}")

class PagoTarjeta(Pago):
    def procesar(self, monto):
        print(f"Cobrando {monto} a la tarjeta")

class PagoEfectivo(Pago):
    def procesar(self, monto):
        print(f"Recibiendo {monto} en efectivo")

def realizar_compra(metodo_pago, monto):
    metodo_pago.procesar(monto)

realizar_compra(PagoTarjeta(), 50)
realizar_compra(PagoEfectivo(), 30)`, q:"¿Qué principio de POO permite que la función realizar_compra() funcione con cualquier tipo de pago sin necesitar un if/else para cada caso?",
 o:[["Polimorfismo",1,"realizar_compra() no necesita saber si recibió un PagoTarjeta o un PagoEfectivo — simplemente llama a .procesar(), y cada objeto ejecuta SU PROPIA versión de ese método. Esto elimina la necesidad de condicionales explícitos por tipo, gracias al polimorfismo."],
    ["Encapsulación",0,"No hay atributos ocultos ni control de acceso en juego aquí; el punto central es que el MISMO método llamado sobre distintos objetos produce comportamientos distintos — eso es polimorfismo."],
    ["Composición",0,"No hay ninguna clase que contenga objetos de otra como atributo; realizar_compra() solo recibe un objeto como PARÁMETRO y llama a su método, sin componerlo dentro de otra estructura."],
    ["Sobrecarga de métodos (overloading)",0,"Python no soporta sobrecarga de métodos por firma como Java o C++; lo que ocurre aquí es SOBREESCRITURA (override) de un método entre clases relacionadas por herencia, que habilita el polimorfismo."]]},

{c:"Principios POO", k:`class Reporte(ABC):
    def generar_encabezado(self):
        return "=== REPORTE ==="
    @abstractmethod
    def generar_cuerpo(self):
        pass
    def generar_completo(self):
        return self.generar_encabezado() + "\\n" + self.generar_cuerpo()

class ReporteVentas(Reporte):
    def generar_cuerpo(self):
        return "Total de ventas: $1000"`, q:"¿Qué patrón de diseño / principio de POO ilustra el método generar_completo() en la clase abstracta?",
 o:[["Método plantilla (template method): define el flujo general reutilizando un método concreto y delegando una parte específica a las subclases mediante abstracción",1,"generar_completo() combina un método YA implementado (generar_encabezado, igual para todos) con uno abstracto (generar_cuerpo, que cada subclase define a su manera). Esto es el patrón 'template method', construido sobre el pilar de Abstracción."],
    ["Solo Encapsulación, porque los métodos están dentro de la clase",0,"Que los métodos estén 'dentro de la clase' no es en sí encapsulación (eso requiere ocultar DATOS con atributos privados). Aquí el foco es la abstracción: un método base define la estructura y delega una parte a las subclases."],
    ["Solo Herencia, porque ReporteVentas extiende de Reporte",0,"La herencia SÍ está presente, pero no explica por sí sola por qué generar_completo() funciona: lo que realmente permite el diseño es que Reporte define el flujo general usando un método aún no implementado (abstracción)."],
    ["Ninguno en particular, es solo una función normal",0,"No es solo una función normal: combina intencionalmente un método concreto reutilizable con uno abstracto que cada subclase debe completar — es un patrón de diseño reconocible basado en abstracción."]]},

{c:"Principios POO", k:`class Sensor:
    def __init__(self, id_sensor):
        self._id = id_sensor
        self._activo = True
    def desactivar(self):
        self._activo = False
    def esta_activo(self):
        return self._activo

class SensorTemperatura(Sensor):
    def __init__(self, id_sensor, unidad):
        super().__init__(id_sensor)
        self.unidad = unidad
    def leer(self):
        if not self.esta_activo():
            return None
        return f"25 {self.unidad}"`, q:"¿Qué principio se refuerza al usar self.esta_activo() dentro de leer(), en vez de acceder directamente a self._activo?",
 o:[["Encapsulación: se accede al estado interno a través de un método de la clase padre, en vez de leer directamente el atributo protegido desde otra parte del código",1,"Aunque _activo es técnicamente accesible (un solo guion bajo), usar el método esta_activo() heredado mantiene una capa de control: si en el futuro cambia CÓMO se determina si el sensor está activo, solo hay que modificar ese método, no cada lugar que lo usa."],
    ["Polimorfismo, porque leer() se comporta diferente según el sensor",0,"No hay ningún OTRO método leer() sobreescrito en otra subclase compitiendo por el mismo comportamiento en este fragmento; el foco es que se respeta el acceso controlado al estado, que es encapsulación."],
    ["Abstracción, porque Sensor no se puede instanciar directamente",0,"Sensor en este código NO es una clase abstracta (no hereda de ABC ni tiene @abstractmethod); es una clase concreta normal, perfectamente instanciable por sí sola."],
    ["Composición, porque SensorTemperatura contiene un objeto Sensor",0,"No hay composición aquí: SensorTemperatura EXTIENDE de Sensor (herencia), no contiene una instancia de Sensor como atributo separado."]]},

{c:"Principios POO", k:`class Notificador:
    def enviar(self, mensaje):
        raise NotImplementedError("Las subclases deben implementar enviar()")

class NotificadorEmail(Notificador):
    def enviar(self, mensaje):
        print(f"Email enviado: {mensaje}")

n = Notificador()
n.enviar("Hola")`, q:"¿Qué ocurre al ejecutar las últimas dos líneas?",
 o:[["Se lanza la excepción NotImplementedError, porque Notificador() sí se puede instanciar (no usa ABC), pero su método enviar() está diseñado para fallar si no fue sobreescrito",1,"A diferencia de @abstractmethod (que bloquea la instanciación), 'raise NotImplementedError' es una forma manual de simular abstracción: la clase SÍ se puede instanciar, pero al llamar enviar() sin haberlo sobreescrito, se lanza el error explícitamente en tiempo de ejecución."],
    ["No pasa nada, imprime 'Email enviado: Hola'",0,"Eso ocurriría si se llamara n.enviar() sobre una instancia de NotificadorEmail, no de Notificador directamente. Aquí 'n' es instancia de la clase BASE, cuyo método simplemente lanza el error."],
    ["Error de instanciación, como con las clases ABC",0,"Notificador NO hereda de ABC ni usa @abstractmethod, así que SÍ se puede instanciar sin problema (n = Notificador() funciona). El error ocurre después, al LLAMAR a enviar(), no al crear el objeto."],
    ["Error de sintaxis en la definición de la clase",0,"No hay ningún error de sintaxis; 'raise NotImplementedError(...)' es una instrucción completamente válida en Python, usada comúnmente para simular métodos que deben ser sobreescritos."]]},

{c:"Principios POO", k:`class Forma:
    def __init__(self, nombre):
        self.nombre = nombre
    def describir(self):
        return f"Soy una forma llamada {self.nombre}"

class Triangulo(Forma):
    def __init__(self, nombre, base, altura):
        super().__init__(nombre)
        self.base = base
        self.altura = altura
    def describir(self):
        descripcion_base = super().describir()
        return f"{descripcion_base}, con área {self.base * self.altura / 2}"

t = Triangulo("Tri1", 6, 4)
print(t.describir())`, q:"¿Qué imprime print(t.describir())?",
 o:[["Soy una forma llamada Tri1, con área 12.0",1,"super().describir() reutiliza el mensaje base de la clase padre ('Soy una forma llamada Tri1'), y describir() en Triangulo le agrega el cálculo del área: 6*4/2 = 12.0. Ambas partes se combinan en un solo string."],
    ["Soy una forma llamada Tri1",0,"Ese sería solo el resultado de llamar a describir() de la clase PADRE sin la parte extra. Pero Triangulo SOBREESCRIBE describir() y le agrega el cálculo del área al final."],
    ["con área 12.0",0,"Falta la primera parte: super().describir() SÍ se ejecuta y aporta el texto base antes de concatenar el área — el resultado final incluye ambas partes."],
    ["Error, no se puede usar super() dentro de un método sobreescrito con lógica adicional",0,"Sí se puede: llamar a super().describir() dentro de una versión sobreescrita del mismo método es exactamente el patrón recomendado para extender comportamiento sin duplicar código."]]},

{c:"Debug vista función", k:`1  def crear_consulta(request, paciente_id):
2      paciente = get_object_or_404(Paciente, pk=paciente_id)
3      if request.method == 'POST':
4          form = ConsultaForm(request.POST)
5          if form.is_valid():
6              consulta = form.save(commit=False)
7              consulta.paciente = paciente
8              consulta.save()
9              return redirect('paciente_detail', pk=paciente_id)
10     else:
11         form = ConsultaForm()
12     return render(request, 'consulta_form.html', {'form': form, 'paciente': paciente})`,
 q:"Le indican que el modelo, urls, template y form no tienen errores. Esta vista SÍ funciona correctamente. ¿Por qué es correcto usar commit=False en la línea 6?",
 o:[["Porque 'paciente' no es un campo que venga del formulario — hay que asignarlo manualmente ANTES de guardar definitivamente en la línea 8",1,"El ConsultaForm probablemente no incluye el campo 'paciente' entre sus campos (se obtiene de la URL, no del usuario). commit=False permite crear el objeto en memoria, asignarle el paciente correcto, y recién ahí guardarlo completo con consulta.save()."],
    ["Porque siempre hay que usar commit=False al crear cualquier objeto con un ModelForm",0,"No es una regla universal: commit=False solo es necesario cuando hace falta modificar el objeto ANTES de guardarlo. Si todos los campos vinieran del formulario, form.save() directo sería suficiente."],
    ["Porque get_object_or_404 requiere que el objeto se guarde en dos pasos",0,"get_object_or_404 (línea 2) no tiene ninguna relación con cómo se guarda el nuevo objeto Consulta; son operaciones independientes."],
    ["Es un error, debería ser commit=True para que funcione",0,"Si fuera commit=True (o simplemente sin el parámetro), el objeto se guardaría INMEDIATAMENTE en la línea 6, sin el campo 'paciente' asignado todavía — eso rompería la vista, no la arreglaría."]]},
];
