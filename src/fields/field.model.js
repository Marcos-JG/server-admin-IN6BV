'use strict';
import mongoose  from "mongoose";

const fieldSchema = new mongoose.Schema(
    {
        fieldName: {
            type: String,
            require: [true, 'El nombre del campo es requerido'],
            trim: true,
            maxLength: [100, 'El nombre no puede exceder los 100 caracteres'],
        },
        fieldType: {
            type: String,
            require: [true, 'El tipo de campo es requerido'],
            enum: {
                values: ['NATURAL', 'SINTETICA', 'CONCRETO'],
                message: 'Tipo de superficie no valida',
            },
        },
        capacity:{
            type: String,
            require: [true, 'La capacidad es requerida'],
            enum:{
                values: ['FUTBOL_5', 'FUTBOL_7', 'FUTBOL_11'],
                message: 'Capacidad no valida',

            },
        },
         pricePerHour:{
            type: Number,
            require: [true, 'El precio por hora es requerido'],
            min: [0, 'El precio por hora debe ser mayor o igual a 0'],
         },

         description: {
            type: String,
            trim: true,
            maxLength: [500, 'La descripción no puede exceder los 500 caracteres'],
         },

         photo:{
            type: String,
            default: null,
         },

         isActive:{
            type: Boolean,
            default: true,
         }
    },

    {
        timestamps: true,
        versionKey: false
    }
)

fieldSchema.index({ isActive: 1 });
fieldSchema.index({ fieldType: 1 });
fieldSchema.index({ isActive: 1, fieldType: 1 });

export default mongoose.model('Field', fieldSchema);