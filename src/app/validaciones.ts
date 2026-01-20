import { AbstractControl, ValidationErrors } from '@angular/forms';

export class Validaciones {

    /**
     * Valida que una cadena tenga una longitud entre min y max caracteres
     * @param min - Longitud mínima (0 si no hay mínimo)
     * @param max - Longitud máxima (null si no hay máximo)
     */
    static validarString(min: number, max: number | null) {
        return (control: AbstractControl): ValidationErrors | null => {
            const cadena = control.value;

            if (cadena == "" && min == 0) {
                return null;
            }

            if (min == 0 && max != null) {
                if ((isNaN(cadena) && cadena.length <= max) || cadena == "") {
                    return null;
                }
            }

            if (min > 0 && max == null) {
                if (isNaN(cadena) && cadena.length >= min) {
                    return null;
                }
            }

            if (min > 0 && max != null) {
                if (isNaN(cadena) && cadena.length >= min && cadena.length <= max) {
                    return null;
                }
            }

            return { validarString: true };
        };
    }

    /**
     * Valida que un número tenga una longitud entre min y max dígitos
     * @param min - Longitud mínima
     * @param max - Longitud máxima
     */
    static validarNumero(min: number, max: number) {
        return (control: AbstractControl): ValidationErrors | null => {
            const cadena = control.value;

            if (cadena == "") {
                return null;
            }

            if (!isNaN(cadena) && cadena.length >= min && cadena.length <= max) {
                return null;
            }

            return { validarNumero: true };
        };
    }

    /**
     * Valida un teléfono español con formato [679]XXXXXXXX
     * Primer dígito debe ser 6, 7 o 9 y tener 9 dígitos en total
     */
    static validarTelefono(control: AbstractControl): ValidationErrors | null {
        const cadena = control.value;

        if (cadena == "") {
            return null;
        }

        if (
            !isNaN(cadena) &&
            cadena.length == 9 &&
            (cadena.charAt(0) == '9' || cadena.charAt(0) == '7' || cadena.charAt(0) == '6')
        ) {
            return null;
        }

        return { validarTelefono: true };
    }

    /**
     * Valida un código postal español (5 dígitos, primeros 2 entre 01 y 52)
     */
    static validarCP(control: AbstractControl): ValidationErrors | null {
        const cadena = control.value;

        if (cadena == "") {
            return null;
        }

        if (
            !isNaN(cadena) &&
            cadena.length == 5 &&
            parseInt(cadena.substr(0, 2)) > 0 &&
            parseInt(cadena.substr(0, 2)) < 53
        ) {
            return null;
        }

        return { validarCP: true };
    }

    /**
     * Valida un DNI español (8 dígitos + 1 letra)
     * Verifica formato y que la letra sea correcta según el algoritmo
     */
    static validarDNI(control: AbstractControl): ValidationErrors | null {
        var regex = /^[0-9]{8}[A-Z]$/;
        var letrasArray = "TRWAGMYFPDXBNJZSQVHLCKE";
        const dni = control.value;

        if (dni == "") {
            return null;
        }

        if (!regex.test(dni)) {
            return { validarDNI: true };
        }

        var numeroDni = parseInt(dni.substring(0, 8), 10);
        var letraDni = letrasArray[numeroDni % 23];

        if (letraDni != dni.substring(8)) {
            return { validarDNI: true };
        }

        return null;
    }

    /**
     * Valida una fecha en formato yyyy-mm-dd
     * Verifica que sea una fecha válida y no sea futura
     */
    static validarFecha(control: AbstractControl): ValidationErrors | null {
        const fecha = control.value;

        if (fecha == "") {
            return null;
        }

        // Formato correcto yyyy-mm-dd
        var regex = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
        if (!regex.test(fecha)) {
            return { validarFecha: true };
        }

        // Extraer partes de la fecha
        var year = parseInt(fecha.substring(0, 4), 10);
        var mes = parseInt(fecha.substring(5, 7), 10);
        var dia = parseInt(fecha.substring(8, 10), 10);

        // Validar mes
        if (mes < 1 || mes > 12) {
            return { validarFecha: true };
        }

        // Calcular si es bisiesto
        var esBisiesto = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

        // Validar días según el mes
        if (mes === 2) { // Febrero
            if (esBisiesto) {
                if (dia < 1 || dia > 29) {
                    return { validarFecha: true };
                }
            } else {
                if (dia < 1 || dia > 28) {
                    return { validarFecha: true };
                }
            }
        } else if ([4, 6, 9, 11].includes(mes)) {
            if (dia < 1 || dia > 30) {
                return { validarFecha: true };
            }
        } else {
            if (dia < 1 || dia > 31) {
                return { validarFecha: true };
            }
        }

        // Validar que no sea superior a la fecha actual
        var miFecha = new Date(year, mes - 1, dia);
        var fechaActual = new Date();

        if (miFecha > fechaActual) {
            return { validarFecha: true };
        }

        return null;
    }

    /**
     * Valida un email con formato básico
     */
    static validarEmail(control: AbstractControl): ValidationErrors | null {
        const email = control.value;

        if (email == "") {
            return null;
        }

        const regex = /^\S+@\S+\.\S+$/;
        if (!regex.test(email)) {
            return { validarEmail: true };
        }

        return null;
    }

    /**
     * Valida que un archivo tenga extensión .png, .jpg o .gif
     * @param control - Control con el nombre del archivo
     */
    static validarExtension(control: AbstractControl): ValidationErrors | null {
        const input = control.value;

        if (!input || input === "") {
            return null;
        }

        var nombre = input.toLowerCase();
        if (
            nombre.endsWith(".png") ||
            nombre.endsWith(".jpg") ||
            nombre.endsWith(".gif")
        ) {
            return null;
        }

        return { validarExtension: true };
    }

    /**
     * Obtiene el nombre de la provincia española según el código postal
     * @param codigoPostal - Código postal de 5 dígitos
     * @returns Nombre de la provincia o "Código desconocido"
     */
    static obtenerProvincia(codigoPostal: string): string {
        const provincias = [
            { codigo: "01", nombre: "Álava" },
            { codigo: "02", nombre: "Albacete" },
            { codigo: "03", nombre: "Alicante" },
            { codigo: "04", nombre: "Almería" },
            { codigo: "05", nombre: "Ávila" },
            { codigo: "06", nombre: "Badajoz" },
            { codigo: "07", nombre: "Islas Baleares" },
            { codigo: "08", nombre: "Barcelona" },
            { codigo: "09", nombre: "Burgos" },
            { codigo: "10", nombre: "Cáceres" },
            { codigo: "11", nombre: "Cádiz" },
            { codigo: "12", nombre: "Castellón" },
            { codigo: "13", nombre: "Ciudad Real" },
            { codigo: "14", nombre: "Córdoba" },
            { codigo: "15", nombre: "A Coruña" },
            { codigo: "16", nombre: "Cuenca" },
            { codigo: "17", nombre: "Girona" },
            { codigo: "18", nombre: "Granada" },
            { codigo: "19", nombre: "Guadalajara" },
            { codigo: "20", nombre: "Guipúzcoa" },
            { codigo: "21", nombre: "Huelva" },
            { codigo: "22", nombre: "Huesca" },
            { codigo: "23", nombre: "Jaén" },
            { codigo: "24", nombre: "León" },
            { codigo: "25", nombre: "Lleida" },
            { codigo: "26", nombre: "La Rioja" },
            { codigo: "27", nombre: "Lugo" },
            { codigo: "28", nombre: "Madrid" },
            { codigo: "29", nombre: "Málaga" },
            { codigo: "30", nombre: "Murcia" },
            { codigo: "31", nombre: "Navarra" },
            { codigo: "32", nombre: "Ourense" },
            { codigo: "33", nombre: "Asturias" },
            { codigo: "34", nombre: "Palencia" },
            { codigo: "35", nombre: "Las Palmas" },
            { codigo: "36", nombre: "Pontevedra" },
            { codigo: "37", nombre: "Salamanca" },
            { codigo: "38", nombre: "Santa Cruz de Tenerife" },
            { codigo: "39", nombre: "Cantabria" },
            { codigo: "40", nombre: "Segovia" },
            { codigo: "41", nombre: "Sevilla" },
            { codigo: "42", nombre: "Soria" },
            { codigo: "43", nombre: "Tarragona" },
            { codigo: "44", nombre: "Teruel" },
            { codigo: "45", nombre: "Toledo" },
            { codigo: "46", nombre: "Valencia" },
            { codigo: "47", nombre: "Valladolid" },
            { codigo: "48", nombre: "Bizkaia" },
            { codigo: "49", nombre: "Zamora" },
            { codigo: "50", nombre: "Zaragoza" },
            { codigo: "51", nombre: "Ceuta" },
            { codigo: "52", nombre: "Melilla" }
        ];

        if (codigoPostal.length >= 2) {
            var codigoProvincia = codigoPostal.substring(0, 2);
            var provincia = provincias.find(p => p.codigo === codigoProvincia);
            return provincia ? provincia.nombre : "Código desconocido";
        }

        return "";
    }
}
