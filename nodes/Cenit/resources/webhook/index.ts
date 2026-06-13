import type { INodeProperties } from 'n8n-workflow';

export const webhookDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Webhook"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Webhook",
					"value": "GET Setup Webhook",
					"action": "Returns a list of webhooks",
					"description": "Returns a list of webhooks you've previously created. The webhooks are returned in sorted order, with the most recent webhook appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/webhook/"
						}
					}
				},
				{
					"name": "POST Setup Webhook",
					"value": "POST Setup Webhook",
					"action": "Create or update a webhook",
					"description": "Creates or updates the specified webhook. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/webhook/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/webhook/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhook"
					],
					"operation": [
						"GET Setup Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/webhook/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhook"
					],
					"operation": [
						"POST Setup Webhook"
					]
				}
			}
		},
];
