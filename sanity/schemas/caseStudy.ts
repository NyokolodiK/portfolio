import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'caseStudy',
    title: 'Case Study',
    type: 'document',
    fields: [
        defineField({
            name: 'id',
            title: 'Short ID',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
        }),
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'subtitle',
            title: 'Subtitle',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Summary',
            type: 'text',
        }),
        defineField({
            name: 'content',
            title: 'Main Content',
            type: 'markdown',
        }),
        defineField({
            name: 'problem',
            title: 'The Problem',
            type: 'text',
        }),
        defineField({
            name: 'solution',
            title: 'The Solution',
            type: 'text',
        }),
        defineField({
            name: 'constraints',
            title: 'Constraints',
            type: 'array',
            of: [{ type: 'string' }],
            description: 'Technical, organisational or delivery constraints that shaped the work.',
        }),
        defineField({
            name: 'options',
            title: 'Options Considered',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', type: 'string', title: 'Option' },
                        { name: 'summary', type: 'text', title: 'Summary' },
                        { name: 'tradeoffs', type: 'text', title: 'Trade-offs' },
                    ],
                },
            ],
        }),
        defineField({
            name: 'decisions',
            title: 'Key Decisions',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'decision', type: 'string', title: 'Decision' },
                        { name: 'rationale', type: 'text', title: 'Rationale' },
                    ],
                },
            ],
        }),
        defineField({
            name: 'outcomes',
            title: 'Outcomes',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'lessons',
            title: "What I'd Do Differently",
            type: 'text',
        }),
        defineField({
            name: 'techStack',
            title: 'Tech Stack',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Architecture', value: 'Architecture' },
                    { title: 'Migration', value: 'Migration' },
                    { title: 'AI', value: 'AI' },
                    { title: 'Engineering', value: 'Engineering' },
                ],
            },
        }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'string',
        }),
        defineField({
            name: 'internal',
            title: 'Internal System',
            type: 'boolean',
            description: 'Show a confidentiality notice and avoid public links or screenshots.',
            initialValue: false,
        }),
        defineField({
            name: 'impact',
            title: 'Impact Statement',
            type: 'string',
        }),
        defineField({
            name: 'metrics',
            title: 'Metrics',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'label', type: 'string', title: 'Label' },
                        { name: 'value', type: 'string', title: 'Value' },
                    ],
                },
            ],
        }),
        defineField({
            name: 'metricsNote',
            title: 'Metrics Method',
            type: 'text',
            description: 'Explain the baseline, timeframe and source for the metrics above.',
        }),
    ],
})
