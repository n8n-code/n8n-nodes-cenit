import type { INodeProperties } from 'n8n-workflow';

export const translatorDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Translator"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Translator",
					"value": "GET Setup Translator",
					"action": "Returns a list of translators",
					"description": "Returns a list of translators you've previously created. The translators are returned in sorted order, with the most recent translator appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/translator/"
						}
					}
				},
				{
					"name": "POST Setup Translator",
					"value": "POST Setup Translator",
					"action": "Create or update a translator",
					"description": "Creates or updates the specified translator. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/translator/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/translator/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Translator"
					],
					"operation": [
						"GET Setup Translator"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/translator/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Translator"
					],
					"operation": [
						"POST Setup Translator"
					]
				}
			}
		},
];
